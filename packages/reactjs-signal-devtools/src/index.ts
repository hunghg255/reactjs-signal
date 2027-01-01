import { createElement } from 'react';

import { createRoot, type Root } from 'react-dom/client';
import { createEffect, type TWritableSignal } from 'reactjs-signal';

const mountedDevtools = new WeakMap<HTMLElement, { root: Root; stop: () => void }>();

export function mountStoreDevtool(
  storeName: string,
  store: TWritableSignal<any>,
  rootElement?: HTMLElement
) {
  const ReactjsSignalDevtool = () => {
    return null;
  };

  (ReactjsSignalDevtool as any).displayName = `((${storeName})) devtool`;

  if (typeof document === 'undefined') {
    return;
  }

  if (!rootElement) {
    let root = document.getElementById(`reactjs-signal-devtools-${storeName}`);
    if (!root) {
      root = document.createElement('div');
      root.id = `reactjs-signal-devtools-${storeName}`;
    }

    document.body.appendChild(root);
    rootElement = root;
  }

  const mounted = mountedDevtools.get(rootElement);
  mounted?.stop();
  const root = mounted?.root ?? createRoot(rootElement);

  const renderDevtool = (props: any | void) => {
    if (!props) {
      return;
    }

    root.render(createElement(ReactjsSignalDevtool, props));
  };

  renderDevtool(
    typeof store() === 'object'
      ? store()
      : {
        state: store(),
      }
  );

  const stop = createEffect(() => {
    renderDevtool(
      typeof store() === 'object'
        ? store()
        : {
          state: store(),
        }
    );
  });
  mountedDevtools.set(rootElement, { root, stop });
}
