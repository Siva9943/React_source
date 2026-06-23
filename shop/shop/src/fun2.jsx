
export default function Btn(btn){
    // let =>btn.Btn_click()
    let {Btn_click:count}=btn

  

    return(
        <button onClick={()=>btn.Btn_click(btn.bg+1) }>Change</button>
    )
}