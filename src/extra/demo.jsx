const Demo = () => {
  const btnClick = (name) => {
    console.log(`hello ${name}`);
  };
  const btnClick1 = () => {
    console.log(`hello thi is me`);
  };
  const MyHeader2 = styled.h2`
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
  `;
  const Button = styled.button`
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    color: white;
    cursor: pointer;
  `;
  const PrimaryButton = styled(Button)`
    background-color: #007bff;
  `;
  const SuccessButton = styled(Button)`
    background-color: #28a745;
  `;
  return (
    <>
      <div className="header">
        <h1 style={{ color: "yellow" }}>hello this is me, princi</h1>
      </div>
      <br />
      <div className={`header ${app["card"]} ${app["card-bg-color"]}`}>
        <h1 style={{ color: "yellow" }}>hello this is me, princi2</h1>
      </div>
      <br />
      <MyHeader2 className="header">hello this is me</MyHeader2>
      <br />
      <PrimaryButton>Primary</PrimaryButton>
      <SuccessButton>Success</SuccessButton>
      <br />
      <button type="button" onClick={() => btnClick("princi")}>
        click me
      </button>
      <button type="button" onClick={btnClick1}>
        click me
      </button>
    </>
  );
};
export default Demo;
