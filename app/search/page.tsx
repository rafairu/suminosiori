"use client"

import { useState } from 'react';
import Image from 'next/image';

// 模拟搜索结果数据
const mockSearchResults = [
  {
    id: 1,
    title: '鹿柴',
    type: '诗词',
    author: '王維',
    image: '/images/landscape-ink.jpg',
    date: '2026-03-05'
  },
  {
    id: 2,
    title: '風',
    type: '书法',
    author: '王羲之',
    image: '/images/hero-calligraphy.jpg',
    date: '2026-03-04'
  },
  {
    id: 3,
    title: '和',
    type: '篆刻',
    author: '齐白石',
    image: '/images/seal-carving.jpg',
    date: '2026-03-03'
  },
  {
    id: 4,
    title: '富春山居图',
    type: '绘画',
    author: '黄公望',
    image: '/images/landscape-ink.jpg',
    date: '2026-03-01'
  }
];

export default function SearchPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState(mockSearchResults);
  const [activeFilter, setActiveFilter] = useState('all');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // 模拟搜索
    // 实际项目中应发送到API进行搜索
    setSearchResults(mockSearchResults);
  };

  const filteredResults = activeFilter === 'all' 
    ? searchResults 
    : searchResults.filter(item => item.type === activeFilter);

  return (
    <div className="min-h-screen bg-warm-cream py-24">
      <div className="mx-auto max-w-4xl px-6">
        {/* 页面标题 */}
        <div className="flex items-center justify-between mb-12">
          <button
            onClick={() => window.history.back()}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            ← 返回
          </button>
          <div className="flex flex-col items-center gap-4">
            <h1 className="text-2xl font-light tracking-wider text-foreground">
              搜索
            </h1>
            <div className="w-8 h-px bg-cinnabar/50" />
          </div>
          <div className="w-24" />
        </div>

        {/* 搜索表单 */}
        <div className="bg-card border border-border/50 p-8 mb-12">
          <form onSubmit={handleSearch} className="flex gap-4">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索人物、时间、环境、事物等..."
              className="flex-1 px-4 py-3 border border-border/50 bg-background focus:outline-none focus:ring-1 focus:ring-cinnabar"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-foreground text-primary-foreground text-sm tracking-wider hover:bg-foreground/90 transition-colors"
            >
              搜索
            </button>
          </form>
        </div>

        {/* 筛选器 */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 text-sm transition-colors ${
              activeFilter === 'all'
                ? 'text-foreground border-b-2 border-cinnabar'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            全部
          </button>
          <button
            onClick={() => setActiveFilter('诗词')}
            className={`px-4 py-2 text-sm transition-colors ${
              activeFilter === '诗词'
                ? 'text-foreground border-b-2 border-cinnabar'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            诗词
          </button>
          <button
            onClick={() => setActiveFilter('书法')}
            className={`px-4 py-2 text-sm transition-colors ${
              activeFilter === '书法'
                ? 'text-foreground border-b-2 border-cinnabar'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            书法
          </button>
          <button
            onClick={() => setActiveFilter('篆刻')}
            className={`px-4 py-2 text-sm transition-colors ${
              activeFilter === '篆刻'
                ? 'text-foreground border-b-2 border-cinnabar'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            篆刻
          </button>
          <button
            onClick={() => setActiveFilter('绘画')}
            className={`px-4 py-2 text-sm transition-colors ${
              activeFilter === '绘画'
                ? 'text-foreground border-b-2 border-cinnabar'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            绘画
          </button>
        </div>

        {/* 搜索结果 */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {filteredResults.length === 0 ? (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              未找到相关内容
            </div>
          ) : (
            filteredResults.map((item) => (
              <div key={item.id} className="bg-card border border-border/50 p-4 hover:border-cinnabar/50 transition-colors">
                <div className="relative aspect-square mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-sm tracking-wider text-foreground mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">
                  {item.type} · {item.author}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item.date}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
