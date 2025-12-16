import BossElement from "./BossElement";
import "./ExpeditionElement.css";

function ExpeditionElement(props)
{
    const expedition_name=props.expedition_name;
    const expedition_name_written=expedition_name.replaceAll("_"," ");
    console.log(`${expedition_name} ${expedition_name_written}`);

    const bosses=props.bosses;
    let difficulty_sum=0;
    let quality_sum=0;

    for(let boss of bosses)
    {
        difficulty_sum+=boss.Difficulty_Score;
        quality_sum+=boss.Quality_Score;
    }
    const difficulty_average=Math.round(100*difficulty_sum/bosses.length)/100;
    const quality_average=Math.round(100*quality_sum/bosses.length)/100;

    let day_1_bosses=bosses.filter(boss =>boss.Night==1);
    const day_1_boss_elements=day_1_bosses.map(boss=> <BossElement boss={boss} key={boss.Boss+" "+expedition_name}></BossElement>);

    let day_2_bosses=bosses.filter(boss =>boss.Night==2);
    const day_2_boss_elements=day_2_bosses.map(boss=> <BossElement boss={boss} key={boss.Boss+" "+expedition_name}></BossElement>);

    let day_3_bosses=bosses.filter(boss =>boss.Night==3);
    const day_3_boss_elements=day_3_bosses.map(boss=> <BossElement boss={boss} key={boss.Boss+" "+expedition_name}></BossElement>);


    return (<>
    <div className="ExpeditionElement card">
    <h1>Expedition: {expedition_name_written}</h1>
    <h2>Quality Average: {quality_average}</h2>
    <h2>Difficulty Average: {difficulty_average}</h2>
    <h1>Nightlord</h1>
    <div className="card" style={{backgroundColor:"rgb(85, 68, 170) "}}>{day_3_boss_elements}</div>
    <h1>Day 1 Bosses</h1>
    <div className="grid card">{day_1_boss_elements}</div>
    <h1>Day 2 Bosses</h1>
    <div className="grid card">{day_2_boss_elements}</div>
    </div>
    </>
    );
}

export default ExpeditionElement;