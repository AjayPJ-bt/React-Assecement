import React from 'react'

function Student(props){
    return(
        <div>
            <h2 style={{color:"red",fontFamily:"cursive"}}>Name={props.Name}</h2>
            <h4 style={{color:"brown",fontFamily:"fangsong"}}>Department={props.Department}</h4>
            <h4 style={{color:"brown",fontFamily:"fangsong"}}>CGPA={props.CGPA}</h4>
        </div>
    )
}

export default Student;