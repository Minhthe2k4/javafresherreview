

function Status({text, icon: Icon, bg, color}) {
    return (
        <div
            className={`${bg} ${color} px-2 py-2 rounded flex gap-1 text-sm font-medium`} >
            {text} <Icon size={15}/>
        </div>
    )
}

export default Status