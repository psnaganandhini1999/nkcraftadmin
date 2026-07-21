import { Grid } from "@mui/material";
import { AllCateProductsSec, H3, P, } from "../../assets/css/styledcomponents";
import { useEffect, useState } from "react";
import axios from "axios";
import { API, DOMAIN } from "../../helper/helper";
import PaginatedItems from "../Pagination/pagination";
import Filter from "../../components/filter";
// import Slider from "react-slick";

function AllUsers() {
    const [ customersList, setCustomersList ] = useState([]);
    // const navigate = useNavigate();
    const params = {
        search: "",
        status: ""
    }
    useEffect(() => {
        fetchGetAllCustomers(params);
    }, [])

    const fetchGetAllCustomers = async (params: any) => {
        const token = localStorage.getItem('token');
        const { data } = await axios.get(DOMAIN + API.GET_ALL_CUSTOMER, {
            params,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        setCustomersList(data?.user);
        // console.log(data);
    }

    const getCategoriesList = (data: any) => {
        // console.log(data);
        const params = {
            search: data?.search ? data?.search : "",
            status: data?.status ? data?.status : ""
        }
        fetchGetAllCustomers(params);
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
            fetchGetAllCustomers(params);
        }
    }

    return (
        <AllCateProductsSec className="">
            <div className="container-fluid">   
                <div className="d-flex align-items-center justify-content-between">
                    <div>
                        <H3 bigFt className="">All Customers</H3>
                        <P>Manage your Customers</P>
                    </div>
                </div>   
                <Filter getCategoriesList={getCategoriesList} type="customer" />          
                <Grid container spacing={2} className="banner-content">
                    {/* <ItemsList currentItems={categoriesList} type="category" /> */}
                    <PaginatedItems itemsPerPage={10} data={customersList} type="customer" getEditAndDeleteData={getEditAndDeleteDataList}  />
                </Grid>
            </div>
        </AllCateProductsSec>
    );
}

export default AllUsers;