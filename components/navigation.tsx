"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Bell } from "lucide-react"
import { useLanguage } from "@/app/context/language-context"
import { useNotifications } from "@/app/hooks/use-notifications"

const navItems = [
  { href: "/poetry", labelZh: "诗词", labelJa: "詩詞" },
  { href: "/calligraphy", labelZh: "书法", labelJa: "書道" },
  { href: "/seal-carving", labelZh: "篆刻", labelJa: "篆刻" },
  { href: "/painting", labelZh: "绘画", labelJa: "絵画" },
  { href: "/search", labelZh: "搜索", labelJa: "検索" },
  { href: "/daily-challenge", labelZh: "同题共写", labelJa: "同題共写" },
  { href: "/kanji-anatomy", labelZh: "漢字解剖室", labelJa: "漢字解剖室" },
  { href: "#ink-circle", labelZh: "墨之轮", labelJa: "墨の輪" },
  { href: "#digital-shodo", labelZh: "笔墨实验室", labelJa: "筆墨実験室" },
  { href: "#culture-bridge", labelZh: "文化桥梁", labelJa: "文化橋渡し" },
]

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications()

  useEffect(() => {
    // 检查登录状态
    const user = localStorage.getItem('user')
    setIsLoggedIn(!!user)
  }, [])

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'ja' : 'zh')
  }

  const handleNotificationClick = (notificationId: string) => {
    markAsRead(notificationId)
    setShowNotifications(false)
  }

  const getNotificationText = (notification: any) => {
    switch (notification.type) {
      case 'comment':
        return t('评论了你的作品', 'あなたの作品にコメントしました')
      case 'reply':
        return t('回复了你的评论', 'あなたのコメントに返信しました')
      case 'like':
        return t('给你的作品点了墨', 'あなたの作品に点墨しました')
      default:
        return ''
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav className="mx-auto max-w-7xl flex items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex flex-col items-start">
          <span className="text-xl font-bold tracking-wider text-foreground">
            {"墨の栞"}
          </span>
          <span className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            Sumi no Shiori
          </span>
          <span className="text-[8px] tracking-wider text-muted-foreground/70">
            {t('遇见中国传统美的地方', '中国の伝統美と出会う場所')}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col items-center gap-0.5 text-muted-foreground hover:text-foreground transition-colors duration-300"
            >
              <span className="text-sm tracking-wider">{language === 'zh' ? item.labelZh : item.labelJa}</span>
            </Link>
          ))}
        </div>

        {/* Language, User & Mobile toggle */}
        <div className="flex items-center gap-4">
          {/* Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="hidden lg:flex items-center gap-2 text-xs tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className={language === 'ja' ? 'text-foreground font-medium' : ''}>JP</span>
            <span className="text-border">/</span>
            <span className={language === 'zh' ? 'text-foreground font-medium' : ''}>CN</span>
          </button>

          {/* User Auth Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {isLoggedIn ? (
              <>
                {/* 通知按钮 */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Bell className="size-5" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-5 h-5 bg-cinnabar text-white text-xs rounded-full flex items-center justify-center">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {/* 通知下拉菜单 */}
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-card border border-border/50 shadow-lg z-50">
                      <div className="p-4 border-b border-border/50 flex items-center justify-between">
                        <span className="text-sm font-medium text-foreground">
                          {t('消息通知', '通知')}
                        </span>
                        {unreadCount > 0 && (
                          <button
                            onClick={markAllAsRead}
                            className="text-xs text-muted-foreground hover:text-cinnabar transition-colors"
                          >
                            {t('全部已读', 'すべて既読')}
                          </button>
                        )}
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-4 text-center text-sm text-muted-foreground">
                            {t('暂无通知', '通知はありません')}
                          </div>
                        ) : (
                          notifications.slice(0, 10).map((notification) => (
                            <div
                              key={notification.id}
                              onClick={() => handleNotificationClick(notification.id)}
                              className={`p-4 border-b border-border/30 cursor-pointer hover:bg-secondary/50 transition-colors ${
                                !notification.read ? 'bg-secondary/20' : ''
                              }`}
                            >
                              <div className="flex items-start gap-3">
                                <div className={`w-2 h-2 rounded-full mt-1.5 ${
                                  !notification.read ? 'bg-cinnabar' : 'bg-transparent'
                                }`} />
                                <div className="flex-1">
                                  <p className="text-sm text-foreground">
                                    <span className="font-medium">{notification.fromUser}</span>
                                    {getNotificationText(notification)}
                                  </p>
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {new Date(notification.createdAt).toLocaleString(language === 'zh' ? 'zh-CN' : 'ja-JP')}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <a href="/profile" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {t('个人中心', 'マイページ')}
                </a>
              </>
            ) : (
              <>
                <a href="/auth/signin" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {t('登录', 'ログイン')}
                </a>
                <a href="/auth/signup" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  {t('注册', '登録')}
                </a>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-foreground p-1"
            aria-label={isOpen ? "close menu" : "open menu"}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-md border-b border-border animate-ink-fade">
          <div className="flex flex-col px-6 py-6 gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-baseline gap-3 text-foreground"
              >
                <span className="text-lg tracking-wider">{language === 'zh' ? item.labelZh : item.labelJa}</span>
              </Link>
            ))}
            <div className="pt-4 border-t border-border">
              {/* Mobile Language Toggle */}
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-3 py-3 text-foreground"
              >
                <span>{t('切换语言', '言語切替')}</span>
                <span className="text-muted-foreground">({language === 'zh' ? '中文' : '日本語'})</span>
              </button>

              {/* Mobile User Auth Buttons */}
              {isLoggedIn ? (
                <>
                  <a href="/profile/notifications" className="flex items-center gap-2 py-3 text-foreground hover:text-cinnabar transition-colors">
                    <Bell className="size-4" />
                    <span>{t('消息通知', '通知')}</span>
                    {unreadCount > 0 && (
                      <span className="ml-2 px-2 py-0.5 bg-cinnabar text-white text-xs rounded-full">
                        {unreadCount}
                      </span>
                    )}
                  </a>
                  <a href="/profile" className="block py-3 text-foreground hover:text-cinnabar transition-colors">
                    {t('个人中心', 'マイページ')}
                  </a>
                </>
              ) : (
                <>
                  <a href="/auth/signin" className="block py-3 text-foreground hover:text-cinnabar transition-colors">
                    {t('登录', 'ログイン')}
                  </a>
                  <a href="/auth/signup" className="block py-3 text-foreground hover:text-cinnabar transition-colors">
                    {t('注册', '登録')}
                  </a>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
