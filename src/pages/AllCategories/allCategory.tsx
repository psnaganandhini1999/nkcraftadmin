import { Grid } from "@mui/material";
import { AllCateProductsSec, ButtonSec, H3, Img, P, ProdCategrySec, } from "../../assets/css/styledcomponents";
import heart from "../../assets/images/icons/heart.png";
import ItemsList from "../AllProducts/itemsList";
import { useEffect, useState } from "react";
import axios from "axios";
import { API, DOMAIN } from "../../helper/helper";
import PaginatedItems from "../Pagination/pagination";
import { Link, useNavigate } from "react-router-dom";
import Filter from "../../components/filter";
// import Slider from "react-slick";

function AllCategories() {
    const [ categoriesList, setCategoriesList ] = useState([]);
    const navigate = useNavigate();
    const params = {
        search: "",
        status: ""
    }
    useEffect(() => {
        fetchGetAllCategories(params);
    }, [])

    const fetchGetAllCategories = async (params: any) => {
        const token = localStorage.getItem('token');
        const { data } = await axios.get(DOMAIN + API.GET_ALL_CATEGORY, {
            params,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        setCategoriesList(data?.categories);
        // console.log(data);
    }

    const getCategoriesList = (data: any) => {
        // console.log(data);
        const params = {
            search: data?.search ? data?.search : "",
            status: data?.status ? data?.status : ""
        }
        fetchGetAllCategories(params);
    }

    const getEditAndDeleteDataList = async (id: any) => {
        // getEditAndDeleteData(id)
        console.log(id);
        const token = localStorage.getItem('token');
        const { data } = await axios.delete(`${DOMAIN + API.DELETE_CATEGORY_BY_ID + "/" + id}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        if (data?.success) {
            fetchGetAllCategories(params);
        }
    }

    return (
        <AllCateProductsSec className="">
            <div className="container-fluid">   
                <div className="d-flex align-items-center justify-content-between">
                    <div>
                        <H3 bigFt className="">All Categories</H3>
                        <P>Manage your product categories</P>
                    </div>
                    <ButtonSec className="button button-dark py-1" onClick={() => navigate("/admin/categories/create")}>
                        + Add Category
                    </ButtonSec>
                </div>   
                <Filter getCategoriesList={getCategoriesList} type="category" />          
                <Grid container spacing={2} className="banner-content">
                    {/* <ItemsList currentItems={categoriesList} type="category" /> */}
                    <PaginatedItems itemsPerPage={10} data={categoriesList} type="category" getEditAndDeleteData={getEditAndDeleteDataList}  />
                </Grid>
            </div>
        </AllCateProductsSec>
    );
}

export default AllCategories;