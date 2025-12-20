import Scene from "../narrative/Scene";
import Controls from "../narrative/Controls";
import Narration from "../narrative/Narration";
import SceneController from "../narrative/SceneController";

export default function Stage() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>API Flow Narrative</h1>

      <SceneController />
      <Scene />
      <Narration />
      <Controls />
    </main>
  );
}
