import { useState } from "react";

export default function App() {
  const [learnText, setLearnText] = useState("");
  const onChangeLearnText = (event) => setLearnText(event.target.value);
  const [timeNum, setTimeNum] = useState("");
  const onChangeTimeNum = (event) =>
    setTimeNum(parseInt(event.target.value, 10));
  const [records, setRecords] = useState([]);
  const [error, setError] = useState("");

  const onClickAdd = () => {
    if (timeNum === "" || learnText === "") {
      setError("入力されていない項目があります");
    } else {
      setError("");
      const newText = [...records, [learnText, timeNum]];
      setLearnText("");
      setTimeNum(0);
      setRecords(newText);
    }
  };
  const total = records.reduce((total, record) => {
    return total + record[1];
  }, 0);

  return (
    <div className="App">
      <div className="Name">
        <h1>学習記録一覧</h1>
        <p>
          学習内容
          <input type="text" value={learnText} onChange={onChangeLearnText} />
        </p>
        <p>入力されている学習内容:{learnText}</p>
      </div>

      <div className="Time">
        <p>
          学習時間
          <input type="number" value={timeNum} onChange={onChangeTimeNum} />
          時間
        </p>
        <p>入力されている時間:{timeNum}時間</p>
      </div>
      <div className="registor">
        {records.map((record, index) => (
          <p key={index}>
            {record[0]} {record[1]}時間
          </p>
        ))}

        <button onClick={onClickAdd}>登録</button>
        <p>{error}</p>

        <p>合計時間：{total}/1000(h)</p>
      </div>
    </div>
  );
}