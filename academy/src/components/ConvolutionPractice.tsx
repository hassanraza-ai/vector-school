import { lazy, useId, useState } from "react";
import LabFrame from "./LabFrame";
import LabViewport from "./LabViewport";
import LessonPractice from "./LessonPractice";
import { filterImage, filteredPatch, image, kernels, type KernelId } from "../lib/convolution";
import { convolutionEvidence } from "../lib/foundations-questions";

const ConvolutionScene = lazy(() => import("./LabScenes").then(module => ({ default: module.ConvolutionScene })));

function ConvolutionLab() {
  const controls = useId();
  const [kernel, setKernel] = useState<KernelId>("columns");
  const [stride, setStride] = useState(1);
  const [padding, setPadding] = useState(0);
  const [row, setRow] = useState(0);
  const [column, setColumn] = useState(1);
  const output = filterImage(kernel, stride, padding);
  const patch = filteredPatch(kernel, stride, padding, row, column);
  const indexes = output.map((_, index) => index);

  function reset() {
    setKernel("columns");
    setStride(1);
    setPadding(0);
    setRow(0);
    setColumn(1);
  }

  function changeGrid(setValue: (value: number) => void, value: number) {
    setValue(value);
    setRow(0);
    setColumn(0);
  }

  return (
    <LabFrame labId="convolution">
      <p>At output row 1, column 2, predict the sum from the left–right filter. Choose the top–bottom filter and compare the result at the same location.</p>
      <div className="lab-controls">
        <div>
          <label htmlFor={`${controls}-kernel`}>Filter</label>
          <select id={`${controls}-kernel`} value={kernel} onChange={event => setKernel(event.currentTarget.value as KernelId)}>
            {Object.entries(kernels).map(([id, value]) => <option value={id} key={id}>{value.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${controls}-row`}>Output row</label>
          <select id={`${controls}-row`} value={row} onChange={event => setRow(Number(event.currentTarget.value))}>
            {indexes.map(index => <option value={index} key={index}>{index + 1}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${controls}-column`}>Output column</label>
          <select id={`${controls}-column`} value={column} onChange={event => setColumn(Number(event.currentTarget.value))}>
            {indexes.map(index => <option value={index} key={index}>{index + 1}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={`${controls}-stride`}>Stride</label>
          <select id={`${controls}-stride`} value={stride} onChange={event => changeGrid(setStride, Number(event.currentTarget.value))}>
            <option value="1">Move one cell</option>
            <option value="2">Move two cells</option>
          </select>
        </div>
      </div>
      <div className="button-row">
        <label className="inline-control"><input type="checkbox" checked={padding === 1} onChange={event => changeGrid(setPadding, Number(event.currentTarget.checked))} /> Add a border of zeros</label>
        <button type="button" data-lab-control="reset" onClick={reset}>Reset filter</button>
      </div>
      <p className="lab-readout" role="status">Response {patch.response} at row {row + 1}, column {column + 1} · {output.length} × {output.length} output</p>
      <LabViewport
        labId="convolution"
        objective="Predict the response when the same filter moves to a new patch."
        map={
          <div className="filter-grids">
            <div className="lab-table">
              <table>
                <caption>Input pixels (asterisk marks the active patch)</caption>
                <tbody>{image.map((line, imageRow) => (
                  <tr key={imageRow}>
                    {line.map((pixel, imageColumn) => (
                      <td key={imageColumn}>{pixel}{patch.terms.some(term => term.row === imageRow && term.column === imageColumn) ? " *" : ""}</td>
                    ))}
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <div className="lab-table">
              <table>
                <caption>Output map (asterisk marks the current response)</caption>
                <tbody>{output.map((line, outputRow) => (
                  <tr key={outputRow}>
                    {line.map((number, outputColumn) => <td key={outputColumn}>{number}{row === outputRow && column === outputColumn ? " *" : ""}</td>)}
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        }
        scene={camera => <ConvolutionScene terms={patch.terms} {...camera} />}
        description="The raised weights align with the four pixels used for the selected output."
      />
      <div className="lab-table">
        <table>
          <caption>Filter calculation at the selected output</caption>
          <thead><tr><th scope="col">Input row, column</th><th scope="col">Pixel</th><th scope="col">Weight</th><th scope="col">Product</th></tr></thead>
          <tbody>
            {patch.terms.map(term => (
              <tr key={`${term.row},${term.column}`}>
                <th scope="row">{image[term.row]?.[term.column] === undefined ? "Padding" : `${term.row + 1}, ${term.column + 1}`}</th>
                <td>{term.pixel}</td><td>{term.weight}</td><td>{term.contribution}</td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><th scope="row" colSpan={3}>Sum</th><td>{patch.response}</td></tr></tfoot>
        </table>
      </div>
    </LabFrame>
  );
}

export default function ConvolutionPractice() {
  return (
    <LessonPractice
      lessonId="convolution"
      concept="Filters and local responses"
      practiceTitle="Slide a filter over an image"
      predictionPrompt="A filter adds two pixels on the left and subtracts two on the right. Which side of the patch must be brighter for a positive response?"
      reflectionPrompt="How did changing the filter or its position change the result? Explain using one pixel and its weight."
      {...convolutionEvidence}
    >
      <ConvolutionLab />
      <details>
        <summary>Calculate the same example without the lab</summary>
        <p>The top-middle patch has rows [1, 0] and [1, 0]. With weights [1, −1] in both rows, its response is 1 + 0 + 1 + 0 = 2. With top-row weights [1, 1] and bottom-row weights [−1, −1], the response is 1 + 0 − 1 + 0 = 0.</p>
      </details>
    </LessonPractice>
  );
}
