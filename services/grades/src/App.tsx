import React from 'react';
import { formatDate } from '@packages/shared';

export const App = () => (
  <div>
    <h2>Оценки</h2>
    <p>Дата: {formatDate(new Date())}</p>
  </div>
);

export default App;