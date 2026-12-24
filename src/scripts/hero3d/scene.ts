import {
  Group, LinearFilter, Mesh, MeshBasicMaterial, PerspectiveCamera, PlaneGeometry,
  Scene, SRGBColorSpace, TextureLoader, WebGLRenderer,
} from 'three';

const SCREEN_RATIO = 16 / 9.4;
// x, y, z de cada tela, da primeira (fundo, em cima) à última (frente, embaixo).
const LAYOUT = [[-0.7, 1.7, -0.9], [0.65, 0.6, -0.3], [-0.65, -0.6, 0.3], [0.7, -1.7, 0.9]];

/** Monta as telas flutuando no palco e devolve a função que desfaz tudo. */
export function mountHeroScene(stage: HTMLElement, textureUrls: string[]): () => void {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  stage.append(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.z = 9;
  const group = new Group();
  scene.add(group);

  const geometry = new PlaneGeometry(3.2, 3.2 / SCREEN_RATIO);
  const loader = new TextureLoader();
  const disposables: { dispose(): void }[] = [geometry];
  let frame = 0;
  let disposed = false;
  let visible = true;
  let pointerX = 0;
  let pointerY = 0;

  const resize = () => {
    const { clientWidth, clientHeight } = stage;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
  };

  const render = (time: number) => {
    group.children.forEach((screen, i) => {
      screen.position.y = LAYOUT[i][1] + Math.sin(time / 1400 + i * 1.7) * 0.07;
    });
    group.rotation.y += (-0.28 + pointerX * 0.18 - group.rotation.y) * 0.05;
    group.rotation.x += (0.08 + pointerY * 0.1 - group.rotation.x) * 0.05;
    renderer.render(scene, camera);
    stage.classList.add('has-3d');
  };

  const loop = (time: number) => {
    render(time);
    frame = requestAnimationFrame(loop);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const play = () => {
    if (!frame && !disposed && visible && !document.hidden && group.children.length) frame = requestAnimationFrame(loop);
  };

  const onPointer = (event: PointerEvent) => {
    pointerX = event.clientX / window.innerWidth - 0.5;
    pointerY = event.clientY / window.innerHeight - 0.5;
  };
  const onVisibility = () => (document.hidden ? stop() : play());
  const onContextLost = (event: Event) => {
    event.preventDefault();
    dispose();
  };

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) play();
    else stop();
  });
  const resizeObserver = new ResizeObserver(resize);

  function dispose() {
    if (disposed) return;
    disposed = true;
    stop();
    observer.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener('pointermove', onPointer);
    document.removeEventListener('visibilitychange', onVisibility);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    disposables.forEach((item) => item.dispose());
    renderer.dispose();
    canvas.remove();
    stage.classList.remove('has-3d');
  }

  Promise.all(textureUrls.map((url) => loader.loadAsync(url)))
    .then((textures) => {
      if (disposed) return textures.forEach((texture) => texture.dispose());
      textures.forEach((texture, i) => {
        texture.colorSpace = SRGBColorSpace;
        texture.minFilter = LinearFilter;
        texture.generateMipmaps = false;
        // Corta a captura pela base para preencher o plano sem distorcer.
        const image = texture.image as HTMLImageElement;
        const ratio = image.width / image.height;
        if (ratio < SCREEN_RATIO) {
          texture.repeat.set(1, ratio / SCREEN_RATIO);
          texture.offset.set(0, 1 - ratio / SCREEN_RATIO);
        } else {
          texture.repeat.set(SCREEN_RATIO / ratio, 1);
          texture.offset.set((1 - SCREEN_RATIO / ratio) / 2, 0);
        }
        const material = new MeshBasicMaterial({ map: texture });
        const screen = new Mesh(geometry, material);
        screen.position.set(LAYOUT[i][0], LAYOUT[i][1], LAYOUT[i][2]);
        group.add(screen);
        disposables.push(texture, material);
      });
      play();
    })
    .catch(dispose); // Sem textura, fica a imagem parada.

  resize();
  observer.observe(stage);
  resizeObserver.observe(stage);
  window.addEventListener('pointermove', onPointer, { passive: true });
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onContextLost);
  return dispose;
}
