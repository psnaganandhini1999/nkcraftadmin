import React, { useState } from "react";
import { ButtonSec, H2, H5, HeaderMainSec, Img, P } from "../assets/css/styledcomponents";
import { Grid } from "@mui/material";
import { Link } from "react-router-dom";
import headerLogo from "../assets/images/logo2.png";
import MenuIcon from '@mui/icons-material/Menu';
import notify from "../assets/images/header/notify.svg";
import heart from "../assets/images/header/heart.svg";
import bag from "../assets/images/header/bag.svg";

function HeaderMain() {
    const [ isExpanded, setIsExpanded ]: any = useState(false);
    const [ activeMenu, setActiveMenu ]: any = useState(false);
    const [ isOpen, setIsOpen ]: any = useState(false);
    const [ serOpen, setSerOpen ]: any = useState(false);
    const [ proOpen, setProOpen ]: any = useState(false);
    const [ activeTab, setActiveTab ] = useState("tab1");
    const [ activeSerTab, setActiveSerTab ] = useState("tab8");
    const [ activeIndex, setActiveIndex ] = useState(0);
    const token = localStorage.getItem('token');
    
    const subMenu = [ 
        { icon: notify, path: "" },
    ]
    const handleToggle = () => {
        if (window.screen.width < 991) {
        setIsExpanded(!isExpanded)
        }
    }

    const handleTabClick = (tabId: any) => {
        setActiveTab(tabId);
    };
    
    const handleSerTabClick = (tabId: any) => {
        setActiveSerTab(tabId);
    };
  
    const handleChange = (i: Number, name: String) => {
        setActiveMenu(i)
        if (name === "Services") {
            setSerOpen(true);
            setProOpen(false);
        } else if (name === "Product") {
            setProOpen(true);
            setSerOpen(false);
        }
    }
    
    const handleClick = () => {
        console.log("clicked");
        setIsOpen(!isOpen);
    }

    const clearLocalStorage = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.reload();
    }

    return (
        <HeaderMainSec>
        <div className='header-section'>
            <Grid container className="header" justifyContent={"space-between"} alignItems={"center"}>
                <Grid size={1}>
                    <div className="headerLeft">
                    <Link to={"/"}>
                        <img src={headerLogo} alt="headerLogo" className="headerImg" />
                    </Link>
                    </div>
                </Grid>
                <Grid size={2} justifyContent={"end"} sx={{ textAlign: "right"}} className="headerRight pe-3">
                    <div className="d-flex align-items-center justify-content-end">
                        {subMenu?.map((d, j) => {
                            return <Link key={j} to={d.path} className="mx-2">
                                <Img src={d.icon} alt="icons" className="size20px"/>
                            </Link>
                        })}
                        <ButtonSec className="button button-dark phone" onClick={handleClick}> 
                            Admin
                        </ButtonSec>
                    </div>
                </Grid>
            </Grid>
        </div>
        </HeaderMainSec>
    );
}

export default HeaderMain;