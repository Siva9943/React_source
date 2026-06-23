import { useEffect, useState } from "react";
import './styleapi.css'

export default function ApiCall() {
    const [userData, setUserData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                let response = await fetch("https://jsonplaceholder.typicode.com/users");
                let data = await response.json();
                setUserData(data);
            } catch (error) {   
                console.error("Error fetching data:", error);
            }
        };
        fetchData();
    }, []);

    console.log(userData);

    return (
        <>
            {userData.map((crr) => (
                <div className="card" key={crr.id}>
                    <table>
                        <tbody>
                            <tr>
                                <th>Name:</th>
                                <td>{crr.name}</td>
                            </tr>
                            <tr>
                                <th>Email:</th>
                                <td>{crr.email}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            ))}
        </>
    );
}
