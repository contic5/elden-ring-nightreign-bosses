import './BossElement.css'

function BossElement(props)
{
    const boss=props.boss;
    const boss_name=boss.Boss;
    let img_src=boss.Src;
    let weakness_element="";

    let custom_style={};
    if(boss.Night==3)
    {
        weakness_element=<h2>Weakness: {boss.Weakness}</h2>;
        custom_style={border: "none", borderWidth:"0px"};
    }
    
    
    return (<>
    <div className="BossElement card" style={custom_style}>
    <div className="card-body" style={custom_style}>
    <img src={img_src} className="boss_img card-img-top"></img>
    <h2 className="card-title">{boss_name}</h2>
    {weakness_element}
    <ul className="list-group list-group-flush">
    <li className="list-group-item"><h3>Quality: {boss.Quality_Score}</h3></li>
    <li className="list-group-item"><h3>Difficulty: {boss.Difficulty_Score}</h3></li>
    </ul>
    </div>
    </div>
    </>
    );
}

export default BossElement;