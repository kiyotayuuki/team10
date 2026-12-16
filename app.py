import json
import os
import re
import secrets
import threading
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse


ROOT = Path(__file__).resolve().parent
STATIC_FILES = {
    "index.html": ROOT / "index.html",
    "styles.css": ROOT / "styles.css",
    "app.js": ROOT / "app.js",
}
DATA_FILE = Path(os.environ.get("EVENT_DATA_FILE", ROOT / "event_data.json")).resolve()
HOST = os.environ.get("HOST", "127.0.0.1")
PORT = int(os.environ.get("PORT", "8000"))
LOCK = threading.RLock()


def default_state():
    return {
        "visitors": [
            {"id": "visitor-001", "name": "佐藤 葵", "email": "aoi@example.jp", "ticket": "MF-7A29C1", "status": "入場済み"},
            {"id": "visitor-002", "name": "田中 蓮", "email": "ren@example.jp", "ticket": "MF-4D18B2", "status": "入場待ち"},
            {"id": "visitor-003", "name": "鈴木 凛", "email": "rin@example.jp", "ticket": "MF-9C36E5", "status": "入場待ち"},
        ],
        "vendors": [
            {"id": "vendor-001", "name": "たこ焼き本舗", "category": "フード", "status": "営業中", "menu": "たこ焼き / 焼きそば", "waitMinutes": 8, "x": 22, "y": 35},
            {"id": "vendor-002", "name": "青空レモネード", "category": "ドリンク", "status": "営業中", "menu": "自家製レモネード", "waitMinutes": 3, "x": 49, "y": 27},
            {"id": "vendor-003", "name": "森のクレープ", "category": "スイーツ", "status": "準備中", "menu": "季節のフルーツクレープ", "waitMinutes": 0, "x": 73, "y": 40},
            {"id": "vendor-004", "name": "フェス雑貨店", "category": "グッズ", "status": "営業中", "menu": "限定トート / 缶バッジ", "waitMinutes": 0, "x": 37, "y": 68},
        ],
        "tasks": [
            {"id": "task-001", "title": "北ゲートの入場端末を確認", "team": "受付チーム", "done": True},
            {"id": "task-002", "title": "案内サインを入口に設置", "team": "会場チーム", "done": False},
            {"id": "task-003", "title": "模擬店エリアの通路を確認", "team": "安全チーム", "done": False},
            {"id": "task-004", "title": "迷子受付の備品を補充", "team": "受付チーム", "done": False},
        ],
    }


def save_state(state):
    temporary = DATA_FILE.with_suffix(".tmp")
    temporary.write_text(json.dumps(state, ensure_ascii=False, indent=2), encoding="utf-8")
    temporary.replace(DATA_FILE)


def load_state():
    if not DATA_FILE.exists():
        state = default_state()
        save_state(state)
        return state
    try:
        state = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise RuntimeError(f"イベントデータを読み込めません: {error}") from error
    if not isinstance(state, dict) or any(not isinstance(state.get(key), list) for key in ("visitors", "vendors", "tasks")):
        raise RuntimeError("イベントデータの形式が正しくありません")
    return state


STATE = load_state()


class RequestError(Exception):
    def __init__(self, message, status=400):
        super().__init__(message)
        self.status = status


def validate_vendor(payload):
    if not isinstance(payload, dict):
        raise RequestError("店舗情報が正しくありません")
    name = str(payload.get("name", "")).strip()
    category = str(payload.get("category", ""))
    status = str(payload.get("status", "営業中"))
    menu = str(payload.get("menu", "")).strip()
    if not name or len(name) > 80:
        raise RequestError("店舗名を1〜80文字で入力してください")
    if category not in ("フード", "ドリンク", "スイーツ", "グッズ"):
        raise RequestError("カテゴリーを選択してください")
    if status not in ("営業中", "準備中", "休業"):
        raise RequestError("営業状況の値が正しくありません")
    if not menu or len(menu) > 160:
        raise RequestError("販売メニューを1〜160文字で入力してください")
    try:
        wait = int(payload.get("waitMinutes", 0))
        x = int(payload.get("x", 50))
        y = int(payload.get("y", 50))
    except (TypeError, ValueError):
        raise RequestError("待ち時間とマップ位置には整数を入力してください")
    if not 0 <= wait <= 180 or not 0 <= x <= 100 or not 0 <= y <= 100:
        raise RequestError("待ち時間またはマップ位置が範囲外です")
    return {"name": name, "category": category, "status": status, "menu": menu, "waitMinutes": wait, "x": x, "y": y}


class EventHandler(BaseHTTPRequestHandler):
    server_version = "PassageEvent/1.0"

    def send_json(self, payload, status=200):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def read_json(self):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            raise RequestError("リクエストサイズが正しくありません")
        if length <= 0 or length > 1_000_000:
            raise RequestError("リクエストサイズが正しくありません")
        try:
            payload = json.loads(self.rfile.read(length))
        except (UnicodeDecodeError, json.JSONDecodeError):
            raise RequestError("JSONの形式が正しくありません")
        if not isinstance(payload, dict):
            raise RequestError("リクエストの形式が正しくありません")
        return payload

    def do_GET(self):
        path = unquote(urlparse(self.path).path)
        if path == "/api/state":
            with LOCK:
                self.send_json(STATE)
            return
        relative = "index.html" if path == "/" else path.lstrip("/")
        requested = STATIC_FILES.get(relative)
        if requested is None or not requested.is_file():
            self.send_json({"error": "ファイルが見つかりません"}, 404)
            return
        body = requested.read_bytes()
        content_type = "text/javascript; charset=utf-8" if requested.suffix == ".js" else None
        if content_type is None:
            import mimetypes
            content_type = mimetypes.guess_type(str(requested))[0] or "application/octet-stream"
            if content_type.startswith("text/"):
                content_type += "; charset=utf-8"
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        path = unquote(urlparse(self.path).path)
        try:
            with LOCK:
                if path == "/api/visitors":
                    payload = self.read_json()
                    name = str(payload.get("name", "")).strip()
                    email = str(payload.get("email", "")).strip()
                    if not name or len(name) > 80:
                        raise RequestError("来場者名を1〜80文字で入力してください")
                    if len(email) > 160 or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
                        raise RequestError("有効なメールアドレスを入力してください")
                    existing_tickets = {item["ticket"] for item in STATE["visitors"]}
                    ticket = f"MF-{secrets.token_hex(3).upper()}"
                    while ticket in existing_tickets:
                        ticket = f"MF-{secrets.token_hex(3).upper()}"
                    visitor = {
                        "id": str(uuid.uuid4()),
                        "name": name,
                        "email": email,
                        "ticket": ticket,
                        "status": "入場待ち",
                    }
                    STATE["visitors"].append(visitor)
                    save_state(STATE)
                    self.send_json(visitor, 201)
                    return

                match = re.fullmatch(r"/api/entry/([^/]+)", path)
                if match:
                    visitor = next((item for item in STATE["visitors"] if item["id"] == match.group(1)), None)
                    if visitor is None:
                        raise RequestError("来場者が見つかりません", 404)
                    if visitor["status"] != "入場済み":
                        visitor["status"] = "入場済み"
                        save_state(STATE)
                    self.send_json(visitor)
                    return

                match = re.fullmatch(r"/api/tasks/([^/]+)", path)
                if match:
                    task = next((item for item in STATE["tasks"] if item["id"] == match.group(1)), None)
                    if task is None:
                        raise RequestError("タスクが見つかりません", 404)
                    task["done"] = not task["done"]
                    save_state(STATE)
                    self.send_json(task)
                    return

                if path == "/api/vendors":
                    vendor = {"id": str(uuid.uuid4()), **validate_vendor(self.read_json())}
                    STATE["vendors"].append(vendor)
                    save_state(STATE)
                    self.send_json(vendor, 201)
                    return

                self.send_json({"error": "エンドポイントが見つかりません"}, 404)
        except RequestError as error:
            self.send_json({"error": str(error)}, error.status)
        except OSError as error:
            self.log_error("イベントデータを保存できません: %s", error)
            self.send_json({"error": "データを保存できませんでした"}, 500)

    def do_PUT(self):
        path = unquote(urlparse(self.path).path)
        match = re.fullmatch(r"/api/vendors/([^/]+)", path)
        if not match:
            self.send_json({"error": "エンドポイントが見つかりません"}, 404)
            return
        try:
            with LOCK:
                vendor = next((item for item in STATE["vendors"] if item["id"] == match.group(1)), None)
                if vendor is None:
                    raise RequestError("模擬店が見つかりません", 404)
                updated = validate_vendor(self.read_json())
                vendor.update(updated)
                save_state(STATE)
                self.send_json(vendor)
        except RequestError as error:
            self.send_json({"error": str(error)}, error.status)
        except OSError as error:
            self.log_error("イベントデータを保存できません: %s", error)
            self.send_json({"error": "データを保存できませんでした"}, 500)

    def log_message(self, format_string, *args):
        print(f"{self.address_string()} - {format_string % args}")


if __name__ == "__main__":
    missing_files = [str(path) for path in STATIC_FILES.values() if not path.is_file()]
    if missing_files:
        raise SystemExit(f"配信ファイルが見つかりません: {', '.join(missing_files)}")
    server = ThreadingHTTPServer((HOST, PORT), EventHandler)
    server.daemon_threads = True
    print(f"PASSAGE を http://{HOST}:{PORT} で起動しました (終了: Ctrl+C)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nサーバーを終了します")
    finally:
        server.server_close()
