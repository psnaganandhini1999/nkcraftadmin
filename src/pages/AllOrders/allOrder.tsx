import { Grid } from "@mui/material";
import { H3, ProdCategrySec, } from "../../assets/css/styledcomponents";
import { useEffect, useState } from "react";
import axios from "axios";
import { API, DOMAIN } from "../../helper/helper";
import PaginatedItems from "../Pagination/pagination";
import { Link, useNavigate } from "react-router-dom";
import Filter from "../../components/filter";

function AllOrders() {
    const [ categoriesList, setCategoriesList ] = useState([]);
    const navigate = useNavigate();
    const params = {
        search: "",
    }
    useEffect(() => {
        fetchGetAllCategories(params);
    }, [])

    const fetchGetAllCategories = async (params: any) => {
        const token = localStorage.getItem('token');
        const { data } = await axios.get(DOMAIN + API.GET_ALL_ORDER, {
            params,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        setCategoriesList(data?.orders);
        console.log(data);
    }

    const getCategoriesList = (data: any) => {
        // console.log(data);
        const params = {
            search: data?.search ? data?.search : "",
        }
        fetchGetAllCategories(params);
    }

    return (
        <ProdCategrySec className="">
            <div className="container-fluid">   
                <div className="d-flex align-items-center justify-content-between">
                    <div>
                        <H3 bigFt className="">All Orders</H3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link to="/admin/dashboard">Dashborad</Link>
                                </li>
                                <li className="breadcrumb-item active" aria-current="page"><Link to="/admin/categories">Orders</Link></li>
                            </ol>
                        </nav>                    </div>
                </div>   
                <Filter getCategoriesList={getCategoriesList} type="order" />          
                <Grid container spacing={2} className="banner-content">
                    {/* <ItemsList currentItems={categoriesList} type="category" /> */}
                    <PaginatedItems itemsPerPage={10} data={categoriesList} type="order" />
                </Grid>
            </div>
        </ProdCategrySec>
    );
}

export default AllOrders;