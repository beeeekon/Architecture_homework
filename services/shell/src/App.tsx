import React, { Suspense, lazy } from 'react';

const ScheduleApp = lazy(() => import('schedule/ScheduleApp'));
const GradesApp = lazy(() => import('grades/GradesApp'));

export const App = () => {
  const [page, setPage] = React.useState<'schedule' | 'grades'>('schedule');

  return (
    <div>
      <h1>Портал студента</h1>
      <button onClick={() => setPage('schedule')}>Расписание</button>
      <button onClick={() => setPage('grades')}>Оценки</button>
      <Suspense fallback={<div>Загрузка...</div>}>
        {page === 'schedule' ? <ScheduleApp /> : <GradesApp />}
      </Suspense>
    </div>
  );
};