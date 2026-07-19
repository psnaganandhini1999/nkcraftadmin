import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

function Home() {
    const location = useLocation();
    const [locationName, setLocationName] = useState("");
    useEffect(() => {
        setLocationName(location.pathname)
        console.log(locationName);
    },[locationName])

    return (
        <div>
            Dashboard
        </div>
    );
}

export default Home;