/**
 * 共享常量：CSS 变量与构建期 SEO 同时用到的值，避免两边手工同步出现偏差。
 *
 * 这些值与 variables.css 中的 --html-bg 保持一致。
 * 修改时请同步更新 variables.css 的对应声明。
 */
export const THEME_COLORS = {
  day: "#e6f1fd",
  night: "#050a14",
} as const;

export type ThemeName = keyof typeof THEME_COLORS;