const Controls = (props) => {
  return (
    <div className="buttons">
      <button onClick={props.updateRavi}>Update Ravi</button>
      <button onClick={props.addDeepak}>Add Deepak</button>
      <button onClick={props.deleteMeena}>Delete Meena</button>

      <button onClick={props.ageGreater}>Age &gt; 21</button>
      <button onClick={props.ageLess}>Age &lt; 22</button>
      <button onClick={props.mernPython}>MERN / Python</button>
      <button onClick={props.andCondition}>Age&gt;20 & MERN</button>
      <button onClick={props.orCondition}>Java / Python</button>
      <button onClick={props.statusExists}>Status Exists</button>

      <button onClick={props.reset}>Reset</button>
    </div>
  );
};

export default Controls;