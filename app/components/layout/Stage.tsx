import Scene from "../narrative/Scene";
import Controls from "../narrative/Controls";
import Narration from "../narrative/Narration";

export default function Stage() {
  return (
    <main style={{ padding: "40px" }}>
      <h1>API Flow Narrative</h1>

      <Scene />
      <Narration />
      <Controls />
    </main>
  );
}
