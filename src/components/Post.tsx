import '../style/mainComponent/main.css';
export default function Post(props:{title:string,content:string}){
    return(
        <>
           <div className="post">
                <h2>{props.title}</h2>
                <hr/>
                <p>{props.content}</p>
            </div>
        </>
    )
}