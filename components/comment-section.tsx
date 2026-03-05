"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/app/context/language-context';
import { Heart, MessageCircle, Reply, Send, X } from 'lucide-react';

interface Comment {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  isLiked: boolean;
  replies: Reply[];
}

interface Reply {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  isLiked: boolean;
  replyTo?: string;
}

interface CommentSectionProps {
  postId: string;
  postType: 'poetry' | 'calligraphy' | 'seal' | 'painting' | 'challenge';
}

export function CommentSection({ postId, postType }: CommentSectionProps) {
  const { t } = useLanguage();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
    
    // 从localStorage加载评论
    const storedComments = localStorage.getItem(`comments_${postType}_${postId}`);
    if (storedComments) {
      setComments(JSON.parse(storedComments));
    } else {
      // 模拟初始评论数据
      setComments([
        {
          id: '1',
          userId: '2',
          userName: '田中美咲',
          userAvatar: 'M',
          content: t('这首诗写得真好，意境深远。', 'この詩は本当に素晴らしく、深い意境があります。'),
          createdAt: '2026-03-05 10:30',
          likes: 5,
          isLiked: false,
          replies: [
            {
              id: '1-1',
              userId: '3',
              userName: '佐藤翔太',
              userAvatar: 'S',
              content: t('我也这么觉得，特别是第三句。', '私もそう思います、特に3行目が。'),
              createdAt: '2026-03-05 11:00',
              likes: 2,
              isLiked: false,
            }
          ]
        },
        {
          id: '2',
          userId: '4',
          userName: '山田花子',
          userAvatar: 'Y',
          content: t('学到了很多，感谢分享！', 'たくさん学びました、共有ありがとうございます！'),
          createdAt: '2026-03-05 09:15',
          likes: 3,
          isLiked: false,
          replies: []
        }
      ]);
    }
  }, [postId, postType, t]);

  const saveComments = (newComments: Comment[]) => {
    setComments(newComments);
    localStorage.setItem(`comments_${postType}_${postId}`, JSON.stringify(newComments));
  };

  const checkLogin = () => {
    if (!currentUser) {
      setShowLoginModal(true);
      return false;
    }
    return true;
  };

  const handleSubmitComment = () => {
    if (!checkLogin()) return;
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: Date.now().toString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: newComment,
      createdAt: new Date().toLocaleString('zh-CN'),
      likes: 0,
      isLiked: false,
      replies: []
    };

    const newComments = [comment, ...comments];
    saveComments(newComments);
    setNewComment('');

    // 发送通知
    sendNotification('comment', postId, postType);
  };

  const handleSubmitReply = (commentId: string) => {
    if (!checkLogin()) return;
    if (!replyContent.trim()) return;

    const reply: Reply = {
      id: `${commentId}-${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      content: replyContent,
      createdAt: new Date().toLocaleString('zh-CN'),
      likes: 0,
      isLiked: false,
    };

    const newComments = comments.map(c => {
      if (c.id === commentId) {
        return { ...c, replies: [...c.replies, reply] };
      }
      return c;
    });

    saveComments(newComments);
    setReplyContent('');
    setReplyingTo(null);

    // 发送通知
    sendNotification('reply', commentId, postType);
  };

  const handleLikeComment = (commentId: string) => {
    if (!checkLogin()) return;

    const newComments = comments.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          likes: c.isLiked ? c.likes - 1 : c.likes + 1,
          isLiked: !c.isLiked
        };
      }
      return c;
    });

    saveComments(newComments);

    // 发送通知
    if (!comments.find(c => c.id === commentId)?.isLiked) {
      sendNotification('like', commentId, postType);
    }
  };

  const handleLikeReply = (commentId: string, replyId: string) => {
    if (!checkLogin()) return;

    const newComments = comments.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          replies: c.replies.map(r => {
            if (r.id === replyId) {
              return {
                ...r,
                likes: r.isLiked ? r.likes - 1 : r.likes + 1,
                isLiked: !r.isLiked
              };
            }
            return r;
          })
        };
      }
      return c;
    });

    saveComments(newComments);
  };

  const sendNotification = (type: 'comment' | 'reply' | 'like', targetId: string, targetType: string) => {
    // 获取现有通知
    const notifications = JSON.parse(localStorage.getItem('notifications') || '[]');
    
    const notification = {
      id: Date.now().toString(),
      type,
      targetId,
      targetType,
      fromUser: currentUser?.name,
      createdAt: new Date().toISOString(),
      read: false
    };

    notifications.unshift(notification);
    localStorage.setItem('notifications', JSON.stringify(notifications));

    // 触发全局通知事件
    window.dispatchEvent(new CustomEvent('newNotification', { detail: notification }));
  };

  return (
    <div className="mt-12">
      <h3 className="text-lg font-light tracking-wider text-foreground mb-6">
        {t('评论', 'コメント')} ({comments.length})
      </h3>

      {/* 评论输入框 */}
      <div className="bg-card border border-border/50 p-6 mb-8">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder={currentUser ? t('写下你的评论...', 'コメントを書く...') : t('登录后发表评论', 'ログインしてコメントする')}
          disabled={!currentUser}
          className="w-full px-4 py-3 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar resize-none h-24"
        />
        <div className="flex justify-end mt-4">
          <button
            onClick={handleSubmitComment}
            disabled={!currentUser || !newComment.trim()}
            className="flex items-center gap-2 px-6 py-2 bg-foreground text-primary-foreground text-sm tracking-wider hover:bg-foreground/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="size-4" />
            {t('发表评论', 'コメントする')}
          </button>
        </div>
      </div>

      {/* 评论列表 */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-card border border-border/50 p-6">
            {/* 评论头部 */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-secondary flex items-center justify-center text-sm font-medium text-foreground/70">
                {comment.userAvatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-foreground">{comment.userName}</span>
                  <span className="text-xs text-muted-foreground">{comment.createdAt}</span>
                </div>
                <p className="text-sm text-foreground/80 mt-2">{comment.content}</p>
              </div>
            </div>

            {/* 评论操作 */}
            <div className="flex items-center gap-6 ml-14">
              <button
                onClick={() => handleLikeComment(comment.id)}
                className={`flex items-center gap-1 text-xs transition-colors ${
                  comment.isLiked ? 'text-cinnabar' : 'text-muted-foreground hover:text-cinnabar'
                }`}
              >
                <Heart className={`size-4 ${comment.isLiked ? 'fill-current' : ''}`} />
                <span>{t('点墨', '点墨')} {comment.likes > 0 && comment.likes}</span>
              </button>
              <button
                onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <Reply className="size-4" />
                <span>{t('回复', '返信')}</span>
              </button>
            </div>

            {/* 回复输入框 */}
            {replyingTo === comment.id && (
              <div className="ml-14 mt-4">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={replyContent}
                    onChange={(e) => setReplyContent(e.target.value)}
                    placeholder={t('回复 @' + comment.userName + '...', '@' + comment.userName + 'に返信...')}
                    className="flex-1 px-4 py-2 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar text-sm"
                  />
                  <button
                    onClick={() => handleSubmitReply(comment.id)}
                    disabled={!replyContent.trim()}
                    className="px-4 py-2 bg-foreground text-primary-foreground text-sm hover:bg-foreground/90 transition-colors disabled:opacity-50"
                  >
                    {t('发送', '送信')}
                  </button>
                  <button
                    onClick={() => setReplyingTo(null)}
                    className="px-4 py-2 border border-border text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              </div>
            )}

            {/* 回复列表 */}
            {comment.replies.length > 0 && (
              <div className="ml-14 mt-4 space-y-4">
                {comment.replies.map((reply) => (
                  <div key={reply.id} className="bg-secondary/30 p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-secondary flex items-center justify-center text-xs font-medium text-foreground/70">
                        {reply.userAvatar}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{reply.userName}</span>
                          <span className="text-xs text-muted-foreground">{reply.createdAt}</span>
                        </div>
                        <p className="text-sm text-foreground/80 mt-1">{reply.content}</p>
                        <button
                          onClick={() => handleLikeReply(comment.id, reply.id)}
                          className={`flex items-center gap-1 text-xs mt-2 transition-colors ${
                            reply.isLiked ? 'text-cinnabar' : 'text-muted-foreground hover:text-cinnabar'
                          }`}
                        >
                          <Heart className={`size-3 ${reply.isLiked ? 'fill-current' : ''}`} />
                          <span>{t('点墨', '点墨')} {reply.likes > 0 && reply.likes}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 登录提示弹窗 */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border/50 p-8 max-w-md">
            <h3 className="text-lg font-light tracking-wider text-foreground mb-4">
              {t('需要登录', 'ログインが必要です')}
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              {t('请先登录后再进行此操作。', 'この操作を行うにはログインしてください。')}
            </p>
            <div className="flex gap-4">
              <a
                href="/auth/signin"
                className="flex-1 py-3 bg-foreground text-primary-foreground text-sm tracking-wider text-center hover:bg-foreground/90 transition-colors"
              >
                {t('登录', 'ログイン')}
              </a>
              <button
                onClick={() => setShowLoginModal(false)}
                className="flex-1 py-3 border border-border text-sm tracking-wider text-muted-foreground hover:text-foreground transition-colors"
              >
                {t('取消', 'キャンセル')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
