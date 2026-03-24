import '../style/mainComponent/main.css'
import TagButton from './TagButton'
export default function SideMenu(){
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const btns:{id:number,tag:string,chaildContent?:any}[] = [
        {id:1,tag:"Tag1",chaildContent:<><h1>lmslsml</h1><p>lmslsml</p></>},
        {id:2,tag:"Tag2"},
        {id:3,tag:"Tag3"},
        {id:4,tag:"Tag4"},
        {id:5,tag:"Tag5"},
    ]
    return(
        <>
           <div style={{border:"5px solid teal",margin:"25px"}}>
           {btns.map((btn)=>{
            return <TagButton key={btn.id} tag={btn.tag}>
                {btn.chaildContent}
              </TagButton>
           })}
           </div>
        </>
    )
}