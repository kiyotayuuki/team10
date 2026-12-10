package com.example.passage;

import android.app.Activity;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import android.widget.Toast;

public class MainActivity extends Activity {
    private static final int BACKGROUND = Color.rgb(16, 24, 18);
    private static final int SURFACE = Color.rgb(25, 35, 28);
    private static final int RAISED = Color.rgb(32, 44, 35);
    private static final int TEXT = Color.rgb(243, 245, 239);
    private static final int MUTED = Color.rgb(154, 167, 155);
    private static final int GREEN = Color.rgb(183, 243, 107);
    private static final int GREEN_DARK = Color.rgb(35, 53, 27);
    private static final int LINE = Color.rgb(43, 56, 45);

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(BACKGROUND);
        getWindow().setNavigationBarColor(BACKGROUND);
        getWindow().getDecorView().setSystemUiVisibility(0);

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(BACKGROUND);

        ScrollView scrollView = new ScrollView(this);
        scrollView.setFillViewport(true);
        scrollView.addView(buildContent());
        root.addView(scrollView, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1));
        root.addView(buildBottomNavigation());

        setContentView(root);
    }

    private LinearLayout buildContent() {
        LinearLayout content = new LinearLayout(this);
        content.setOrientation(LinearLayout.VERTICAL);
        content.setPadding(dp(22), dp(18), dp(22), dp(28));

        LinearLayout header = row();
        TextView brand = text("●  PASSAGE", 16, GREEN, true);
        brand.setLetterSpacing(0.12f);
        header.addView(brand);
        TextView notifications = text("通知  ○", 13, TEXT, false);
        notifications.setGravity(Gravity.CENTER);
        notifications.setPadding(dp(14), dp(10), dp(14), dp(10));
        notifications.setBackground(background(SURFACE, LINE, 24));
        header.addView(notifications);
        content.addView(header, margins(match(), wrap(), 0, 0, 0, 28));

        TextView date = text("SATURDAY, OCT 18", 12, MUTED, true);
        date.setLetterSpacing(0.08f);
        content.addView(date);
        TextView greeting = text("こんにちは、葵さん     葵", 24, TEXT, true);
        content.addView(greeting, margins(match(), wrap(), 0, 7, 0, 20));

        content.addView(buildEntryCard(), margins(match(), wrap(), 0, 0, 0, 25));
        content.addView(sectionHeading("今日のイベント", "詳細を見る →"));
        content.addView(buildEventCard(), margins(match(), wrap(), 0, 0, 0, 25));
        content.addView(sectionHeading("会場ガイド", "マップを見る →"));
        content.addView(buildVenueCards());
        return content;
    }

    private View buildEntryCard() {
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setPadding(dp(20), dp(20), dp(20), dp(18));
        card.setBackground(background(Color.rgb(34, 49, 30), Color.rgb(67, 91, 52), 24));

        LinearLayout top = row();
        TextView eyebrow = text("YOUR SMART ENTRY", 11, MUTED, true);
        eyebrow.setLetterSpacing(0.08f);
        top.addView(eyebrow);
        TextView enabled = text("● 自動入場 ON", 11, GREEN, true);
        enabled.setPadding(dp(10), dp(7), dp(10), dp(7));
        enabled.setBackground(background(BACKGROUND, GREEN_DARK, 30));
        top.addView(enabled);
        card.addView(top);

        TextView noTicket = text("チケット提示は必要ありません", 13, TEXT, false);
        card.addView(noTicket, margins(match(), wrap(), 0, 26, 0, 8));

        TextView title = text("そのまま、\n入場ゲートへ。", 30, TEXT, true);
        title.setLineSpacing(dp(2), 1f);
        card.addView(title);

        TextView caption = text(
                "会場に着いたら、立ち止まらずに通るだけ。\n入場認証の準備ができています。",
                13, MUTED, false);
        caption.setLineSpacing(dp(4), 1f);
        card.addView(caption, margins(match(), wrap(), 0, 9, 0, 20));

        View divider = new View(this);
        divider.setBackgroundColor(Color.rgb(70, 87, 67));
        card.addView(divider, new LinearLayout.LayoutParams(match(), dp(1)));

        LinearLayout footer = row();
        TextView verified = text("✓  本人確認済み", 12, GREEN, true);
        footer.addView(verified);
        Button settings = button("入場設定を見る →", GREEN);
        settings.setOnClickListener(v -> Toast.makeText(
                this, "自動入場は有効です。本人確認も完了しています。", Toast.LENGTH_SHORT).show());
        footer.addView(settings);
        card.addView(footer, margins(match(), wrap(), 0, 10, 0, 0));
        return card;
    }

    private View buildEventCard() {
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setPadding(dp(16), dp(16), dp(16), dp(15));
        card.setBackground(background(SURFACE, LINE, 19));

        LinearLayout event = row();
        TextView date = text("OCT\n18", 16, GREEN, true);
        date.setGravity(Gravity.CENTER);
        date.setPadding(dp(12), dp(7), dp(12), dp(7));
        date.setBackground(background(GREEN_DARK, GREEN_DARK, 14));
        event.addView(date);

        LinearLayout details = new LinearLayout(this);
        details.setOrientation(LinearLayout.VERTICAL);
        TextView name = text("GREENROOM FESTIVAL", 14, TEXT, true);
        TextView summary = text("音楽とアートを楽しむ一日", 11, MUTED, false);
        details.addView(name);
        details.addView(summary, margins(match(), wrap(), 0, 5, 0, 0));
        LinearLayout.LayoutParams detailsParams = new LinearLayout.LayoutParams(0, wrap(), 1);
        detailsParams.leftMargin = dp(13);
        event.addView(details, detailsParams);
        event.addView(text("›", 24, MUTED, false));
        card.addView(event);

        View divider = new View(this);
        divider.setBackgroundColor(LINE);
        card.addView(divider, margins(match(), dp(1), 0, 15, 0, 12));
        TextView meta = text("◷  開場 10:00       ⌖  横浜赤レンガ倉庫", 11, MUTED, false);
        card.addView(meta);
        return card;
    }

    private View buildVenueCards() {
        LinearLayout cards = row();
        cards.addView(infoCard("⌂", "入場ゲート", "北ゲート A"),
                new LinearLayout.LayoutParams(0, dp(135), 1));
        View gap = new View(this);
        cards.addView(gap, new LinearLayout.LayoutParams(dp(12), 1));
        cards.addView(infoCard("◉", "現在の混雑状況", "● スムーズ"),
                new LinearLayout.LayoutParams(0, dp(135), 1));
        return cards;
    }

    private View infoCard(String icon, String label, String value) {
        LinearLayout card = new LinearLayout(this);
        card.setOrientation(LinearLayout.VERTICAL);
        card.setPadding(dp(15), dp(14), dp(12), dp(12));
        card.setBackground(background(SURFACE, LINE, 19));

        TextView iconView = text(icon, 19, GREEN, true);
        iconView.setGravity(Gravity.CENTER);
        iconView.setBackground(background(RAISED, RAISED, 10));
        card.addView(iconView, new LinearLayout.LayoutParams(dp(33), dp(33)));
        card.addView(text(label, 11, MUTED, false), margins(match(), wrap(), 0, 12, 0, 4));
        card.addView(text(value, 14, TEXT, true));
        return card;
    }

    private View sectionHeading(String title, String action) {
        LinearLayout heading = row();
        heading.addView(text(title, 16, TEXT, true));
        heading.addView(text(action, 12, MUTED, false));
        return headingWithMargin(heading);
    }

    private View headingWithMargin(View view) {
        return margins(view, match(), wrap(), 0, 0, 0, 12);
    }

    private View buildBottomNavigation() {
        LinearLayout navigation = new LinearLayout(this);
        navigation.setGravity(Gravity.CENTER);
        navigation.setPadding(dp(8), dp(10), dp(8), dp(12));
        navigation.setBackgroundColor(SURFACE);

        String[] items = {"⌂\nホーム", "▦\nイベント", "⌖\nマップ", "○\nマイページ"};
        for (int i = 0; i < items.length; i++) {
            TextView item = text(items[i], 11, i == 0 ? GREEN : MUTED, i == 0);
            item.setGravity(Gravity.CENTER);
            item.setLineSpacing(dp(3), 1f);
            navigation.addView(item, new LinearLayout.LayoutParams(0, wrap(), 1));
        }
        return navigation;
    }

    private LinearLayout row() {
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setGravity(Gravity.CENTER_VERTICAL);
        row.setLayoutParams(new LinearLayout.LayoutParams(match(), wrap()));
        return row;
    }

    private TextView text(String value, int sizeSp, int color, boolean bold) {
        TextView view = new TextView(this);
        view.setText(value);
        view.setTextSize(sizeSp);
        view.setTextColor(color);
        if (bold) {
            view.setTypeface(Typeface.DEFAULT, Typeface.BOLD);
        }
        return view;
    }

    private Button button(String label, int color) {
        Button button = new Button(this);
        button.setText(label);
        button.setTextSize(11);
        button.setTextColor(color);
        button.setAllCaps(false);
        button.setMinHeight(0);
        button.setMinimumHeight(0);
        button.setPadding(dp(8), 0, 0, 0);
        button.setBackgroundColor(Color.TRANSPARENT);
        return button;
    }

    private GradientDrawable background(int color, int strokeColor, int radiusDp) {
        GradientDrawable drawable = new GradientDrawable();
        drawable.setColor(color);
        drawable.setCornerRadius(dp(radiusDp));
        if (strokeColor != color) {
            drawable.setStroke(dp(1), strokeColor);
        }
        return drawable;
    }

    private LinearLayout.LayoutParams margins(
            int width, int height, int left, int top, int right, int bottom) {
        LinearLayout.LayoutParams params = new LinearLayout.LayoutParams(width, height);
        params.setMargins(dp(left), dp(top), dp(right), dp(bottom));
        return params;
    }

    private View margins(View view, int width, int height, int left, int top, int right, int bottom) {
        view.setLayoutParams(margins(width, height, left, top, right, bottom));
        return view;
    }

    private int dp(int value) {
        return Math.round(value * getResources().getDisplayMetrics().density);
    }

    private int match() {
        return LinearLayout.LayoutParams.MATCH_PARENT;
    }

    private int wrap() {
        return LinearLayout.LayoutParams.WRAP_CONTENT;
    }
}
