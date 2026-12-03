import { createRoot } from 'react-dom/client';
import { App } from './ui/App';
import './ui/style.css';
import { noSelect } from './ui/noselect';
import { mark } from './perf';
import { registerSW } from './sw-register';
import { PARK_URL } from './net/park';

mark('程式下載好');
registerSW();

noSelect(); // 遊戲畫面不能長按／右鍵反白（樂園介面設計原則）

// 樂園全站聖誕煙火（12/24～1/6，樂園 js/fireworks.js）：大地圖右上角偶爾放一發小的，關卡裡不放；有面板、對話框開著也不放
if (PARK_URL) {
  const fw = document.createElement('script');
  fw.src = `${PARK_URL}js/fireworks.js`;
  fw.dataset.mini = '.world > .board';
  fw.dataset.block = '.say, .talk-cover, .map-stuck';
  document.head.appendChild(fw);
}

createRoot(document.getElementById('root')!).render(<App />);
