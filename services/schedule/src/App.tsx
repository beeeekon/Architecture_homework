import React from 'react';
import { formatDate } from '@packages/shared';

export const App = () => (
  <div>
    <h2>Расписание</h2>
    <p>Сегодня: {formatDate(new Date())}</p>
  </div>
); 
export default App;