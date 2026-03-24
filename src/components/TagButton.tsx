import '../style/mainComponent/main.css';
export default function TagButton(props:{tag:string,children?:React.ReactNode}){
    return(
        <>
           <button className="tagButton">{props.tag}{props.children}</button>
        </>
    )
}