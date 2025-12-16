
function DataElement(props)
{
    const item=props.item
    return(
        <>
        <div style={{display:"block"}}>
        <h2>{item.Name}</h2>
        <h3>${item.Cost} ({item.Item_Count})</h3>
        <img style={{maxWidth:100,maxHeight:100}} src={item.src}></img>
        </div>
        </>
    );
}

export default DataElement;