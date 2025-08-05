function SkillCard({ name, category, level , id , deleteHandler1 }) 
{
    function deleteHandler(e)
    {
        // alert(e.target.id)
        deleteHandler1(e.target.id) ;
    }

    return (
        <div className="skill-card">
            <h3 className="skill-name">{name}</h3>
            <p className="skill-category"><strong>Category:</strong> {category}</p>
            <p className="skill-level"><strong>Level:</strong> {level}</p>
            <button id={id} onClick={deleteHandler}>Delete</button>
        </div>
    );
}

export  {SkillCard};
