import React from 'react';
import "./index.css"
import ReactDOM from 'react-dom/client';
import {App} from './App';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    {/* <h1>Hii from Typescript</h1>
    <App></App>
    <TaskShow></TaskShow> */}
    <App></App>


  </React.StrictMode>
);

