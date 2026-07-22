import { Link } from "react-router-dom"
export default function Navar(){
    return(
        <u1>
            <li>
                <Link to='/add'>Add</Link>
            </li>
             <li>
                <Link to='/subtract'>Subtrct</Link>
            </li>
             <li>
                <Link to='/multiply'>Multiply</Link>
            </li>
             <li>
                <Link to='/divide'>Divide</Link>
            </li>
        </u1>
    )
}