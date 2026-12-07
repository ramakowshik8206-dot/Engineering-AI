import { useMemo } from 'react';
import { PlannerTask, SubjectCentre } from '../types';

export type ConfidenceLevel = 'low' | 'medium' | 'high';

interface PlannerViewProps {
  subjects: SubjectCentre[];
  examDate: string;
  dailyHours: number;
  confidenceMap: Record<string, ConfidenceLevel>;
  completedTaskIds: string[];
  revisedUnitIds: string[];
  onChangeExamDate: (date: string) => void;
  onChangeDailyHours: (hours: number) => void;
  onChangeConfidence: (subjectId: string, level: ConfidenceLevel) => void;
  onToggleTask: (taskId: string) => void;
  onSelectSubject: (subjectId: string) => void;
  onBackHome: () => void;
}

export function PlannerView({
  subjects,
  examDate,
  dailyHours,
  confidenceMap,
  completedTaskIds,
  revisedUnitIds,
  onChangeExamDate,
  onChangeDailyHours,
  onChangeConfidence,
  onToggleTask,
  onSelectSubject,
  onBackHome,
}: PlannerViewProps) {
  const daysUntilExam = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(`${examDate}T00:00:00`);
    const diff = Math.ceil((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return Math.max(1, Math.min(60, Number.isNaN(diff) ? 14 : diff));
  }, [examDate]);

  const scheduleTasks: PlannerTask[] = useMemo(() => {
    const weight = (level: ConfidenceLevel | undefined) =>
      level === 'low' ? 3 : level === 'medium' ? 2 : 1;

    const unitQueue = subjects
      .flatMap((subject) =>
        subject.units.map((unit) => ({
          subject,
          unit,
          priority:
            weight(confidenceMap[subject.id]) * 10 +
            (revisedUnitIds.includes(unit.id) ? 0 : 15),
        }))
      )
      .sort((a, b) => b.priority - a.priority);

    const scheduleDays = Math.min(daysUntilExam, 14);
    const tasks: PlannerTask[] = [];
    const today = new Date();

    for (let d = 0; d < scheduleDays; d++) {
      const dateObj = new Date(today);
      dateObj.setDate(today.getDate() + d);
      const dateLabel = dateObj.toLocaleDateString('en-IN', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });

      const slotsPerDay = dailyHours >= 4 ? 2 : 1;
      for (let s = 0; s < slotsPerDay; s++) {
        const idx = (d * slotsPerDay + s) % Math.max(1, unitQueue.length);
        const item = unitQueue[idx];
        if (!item) continue;
        const id = `plan-d${d}-s${s}-${item.unit.id}`;
        tasks.push({
          id,
          dayOffset: d,
          dateLabel,
          subjectId: item.subject.id,
          subjectTitle: item.subject.title,
          focusTopic: `Unit ${item.unit.unitNumber}: ${item.unit.title}`,
          durationHours: Number((dailyHours / slotsPerDay).toFixed(1)),
          completed: completedTaskIds.includes(id),
        });
      }
    }

    return tasks;
  }, [subjects, daysUntilExam, dailyHours, confidenceMap, revisedUnitIds, completedTaskIds]);

  const completedCount = scheduleTasks.filter((t) => t.completed).length;

  return (
    <div className="max-w-6xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-gutter-sm pb-gutter-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary dark:text-dark-primary hover:underline self-start min-h-[40px]"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>All 9 centres</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-sm">
          <div>
            <h1 className="font-headline text-headline-md md:text-headline-lg text-light-on-surface dark:text-dark-on-surface">
              Revision Planner
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Prioritizes unrevised units and lower-confidence subjects leading up to your exam date.
            </p>
          </div>
          <div className="font-mono text-title-md text-light-primary dark:text-dark-primary tabular-nums">
            {daysUntilExam} days remaining · {completedCount}/{scheduleTasks.length} blocks done
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant rounded-lg p-gutter-md flex flex-col gap-gutter-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Target exam date
              </span>
              <input
                type="date"
                value={examDate}
                onChange={(e) => onChangeExamDate(e.target.value)}
                className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-3 py-2 min-h-[44px] font-mono text-mono-md tabular-nums"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                Daily study hours ({dailyHours} h)
              </span>
              <input
                type="range"
                min={1}
                max={8}
                step={0.5}
                value={dailyHours}
                onChange={(e) => onChangeDailyHours(Number(e.target.value))}
                className="my-auto accent-light-primary dark:accent-dark-primary cursor-pointer min-h-[44px]"
              />
            </label>
          </div>

          <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              Confidence by subject
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Low-confidence subjects receive higher scheduling priority.
            </p>
            <div className="flex flex-col gap-gutter-xs mt-1">
              {subjects.map((subject) => {
                const current = confidenceMap[subject.id] ?? 'medium';
                return (
                  <div
                    key={subject.id}
                    className="flex items-center justify-between gap-2 py-1.5 border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60 last:border-b-0"
                  >
                    <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface truncate">
                      {subject.title}
                    </span>
                    <div className="flex gap-1 shrink-0">
                      {(['low', 'medium', 'high'] as ConfidenceLevel[]).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => onChangeConfidence(subject.id, lvl)}
                          className={`rounded px-2 py-1 min-h-[34px] font-mono text-label-md capitalize border ${
                            current === lvl
                              ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary'
                              : 'bg-light-surface-container-low dark:bg-dark-surface-container-low text-light-on-surface-variant dark:text-dark-on-surface-variant border-light-outline-variant dark:border-dark-outline-variant'
                          }`}
                        >
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Daily Schedule Column */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-xs">
          {scheduleTasks.map((task) => (
            <div
              key={task.id}
              className={`bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border rounded-lg p-gutter-md flex items-center justify-between gap-gutter-sm ${
                task.completed
                  ? 'border-success/50 opacity-80'
                  : 'border-light-outline-variant dark:border-dark-outline-variant'
              }`}
            >
              <div className="flex items-start gap-gutter-sm min-w-0">
                <button
                  type="button"
                  onClick={() => onToggleTask(task.id)}
                  aria-label={`Mark ${task.focusTopic} complete`}
                  className="w-10 h-10 -ml-1 rounded-full inline-flex items-center justify-center shrink-0 text-light-primary dark:text-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
                >
                  <span
                    className={`material-symbols-outlined text-[22px] ${
                      task.completed ? 'text-success filled' : ''
                    }`}
                  >
                    {task.completed ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
                <div className="min-w-0">
                  <div className="font-mono text-label-md text-light-secondary dark:text-dark-secondary tabular-nums">
                    {task.dateLabel} · {task.durationHours}h · {task.subjectTitle}
                  </div>
                  <div
                    className={`font-title text-body-md font-semibold text-light-on-surface dark:text-dark-on-surface ${
                      task.completed ? 'line-through' : ''
                    }`}
                  >
                    {task.focusTopic}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectSubject(task.subjectId)}
                className="rounded-full border border-light-outline-variant dark:border-dark-outline-variant px-3 py-1.5 min-h-[36px] font-label text-label-md text-light-primary dark:text-dark-primary whitespace-nowrap shrink-0 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container"
              >
                Open studio
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
