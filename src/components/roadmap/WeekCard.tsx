import { useState } from 'react';
import { ChevronDown, ChevronUp, BookOpen, ExternalLink } from 'lucide-react';
import type { RoadmapWeek } from '../../types';
import { ChecklistItem } from './ChecklistItem';

const TAG_STYLES: Record<string, { label: string; className: string }> = {
  docs:     { label: '📖 公式',   className: 'bg-blue-50 text-blue-700' },
  video:    { label: '▶ 動画',   className: 'bg-red-50 text-red-700' },
  practice: { label: '✏️ 練習',  className: 'bg-amber-50 text-amber-700' },
  tool:     { label: '🔧 ツール', className: 'bg-gray-100 text-gray-600' },
  article:  { label: '📝 記事',  className: 'bg-emerald-50 text-emerald-700' },
  service:  { label: '🌐 サービス', className: 'bg-purple-50 text-purple-700' },
};

interface WeekCardProps {
  week: RoadmapWeek;
  isCurrent: boolean;
  progress: number;
  isChecked: (key: string) => boolean;
  onToggle: (key: string) => void;
}

export function WeekCard({
  week,
  isCurrent,
  progress,
  isChecked,
  onToggle,
}: WeekCardProps) {
  const [expanded, setExpanded] = useState(isCurrent);

  return (
    <div
      className={`bg-white rounded-2xl shadow-sm overflow-hidden transition-all ${
        isCurrent ? 'ring-2 ring-emerald-500' : ''
      }`}
    >
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center gap-3 text-left"
      >
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${
            isCurrent
              ? 'bg-emerald-500 text-white'
              : progress === 100
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-gray-100 text-gray-500'
          }`}
        >
          W{week.week}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm text-gray-900 truncate">
            {week.title}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs text-gray-500">{week.targetHours}h</span>
            <span className="text-xs text-gray-300">|</span>
            <span className="text-xs text-gray-500">
              難易度 {week.difficulty}
            </span>
            {progress > 0 && (
              <>
                <span className="text-xs text-gray-300">|</span>
                <span className="text-xs text-emerald-600 font-medium">
                  {progress}%
                </span>
              </>
            )}
          </div>
        </div>
        {expanded ? (
          <ChevronUp size={18} className="text-gray-400 shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-gray-400 shrink-0" />
        )}
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-gray-50">
          <p className="text-xs text-gray-500 mt-3 mb-2">
            {week.description}
          </p>

          <div className="mb-3">
            <p className="text-xs font-bold text-gray-700 mb-1.5">学習内容</p>
            <ul className="space-y-1">
              {week.topics.map((topic) => (
                <li
                  key={topic}
                  className="text-xs text-gray-600 flex items-start gap-1.5"
                >
                  <span className="text-emerald-500 mt-0.5">•</span>
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-3">
            <p className="text-xs font-bold text-gray-700 mb-1.5">
              チェックリスト
            </p>
            <div className="space-y-0.5">
              {week.checklist.map((item) => (
                <ChecklistItem
                  key={item.key}
                  label={item.label}
                  checked={isChecked(item.key)}
                  onToggle={() => onToggle(item.key)}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 mb-2">
              <BookOpen size={12} className="text-gray-400" />
              <p className="text-xs font-bold text-gray-700">教材・リンク</p>
            </div>
            <div className="space-y-1.5">
              {week.resources.map((resource) => {
                const tagStyle = TAG_STYLES[resource.tag] ?? TAG_STYLES.docs;
                return (
                  <a
                    key={resource.url}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 hover:bg-gray-100 active:scale-[0.98] transition-all group"
                  >
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${tagStyle.className}`}>
                      {tagStyle.label}
                    </span>
                    <span className="text-xs text-gray-700 flex-1 truncate group-hover:text-emerald-700 transition-colors">
                      {resource.name}
                    </span>
                    <ExternalLink size={12} className="text-gray-300 shrink-0 group-hover:text-emerald-500 transition-colors" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
