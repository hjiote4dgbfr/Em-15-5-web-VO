import './style.css';

export type RedLine1 = {
    name: string;
    href: string;
};

const RedLine = (props: RedLine1) =>{
  return (
    <div className="thin-red-line">
      <p>{props.name}</p>
      <div>
        <a href="/">Home</a>
        <span> - </span>
        <a href={props.href}>{props.name}</a>
      </div>
    </div>
  )
};


export default RedLine;