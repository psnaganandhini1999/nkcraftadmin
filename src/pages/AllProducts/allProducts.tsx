import { Grid } from "@mui/material";
import { AllCateProductsSec, ButtonSec, H3, H5, P } from "../../assets/css/styledcomponents";
import PaginatedItems from "../Pagination/pagination";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { API, DOMAIN } from "../../helper/helper";
import Filter from "../../components/filter";
import { getAllCategories } from "../AllCategories/getCategoriesData";

function AllProducts() {
    const [ productsList, setProductsList ] = useState([]);
    const navigate = useNavigate();
    const params = {
        search: "",
        status: ""
    }
    useEffect(() => {
        fetchGetAllProducts(params);
    }, [])

    const fetchGetAllProducts = async (params: any) => {
        const token = localStorage.getItem('token');
        const { data } = await axios.get(DOMAIN + API.GET_ALL_PRODUCT, {
            params,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        if (data?.products !== "[]" || data?.products !== undefined) {
            const [categoryResponse] =
            await Promise.all([
                getAllCategories(params),
            ]);

            const products = data?.products;
            const categories = categoryResponse;
            const pdtData = products.map((product: any) => {
                const category = categories.find(
                    (category: any) =>
                    category._id === product.category
                );

                return {
                    ...product,
                    category: category?.catName || "Unknown Category",
                };
            });
            // console.log(pdtData, "catData");
            
            setProductsList(pdtData);
        } else {
            setProductsList([]);
        }
        // console.log(data);
    }

    const getProductsList = (data: any) => {
        // console.log(data);
        const params = {
            search: data?.search ? data?.search : "",
            status: data?.status ? data?.status : ""
        }
        fetchGetAllProducts(params);
    }

    const getEditAndDeleteDataList = async (id: any) => {
        // getEditAndDeleteData(id)
        // console.log(id);
        const token = localStorage.getItem('token');
        const { data } = await axios.delete(`${DOMAIN + API.DELETE_CATEGORY_BY_ID + "/" + id}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        if (data?.success) {
            fetchGetAllProducts(params);
        }
    }

    return (
        <AllCateProductsSec className="my-4">
            <div className="container-fluid">
                <div className="d-flex align-items-center justify-content-between">
                    <div>
                        <H3 bigFt className="">All Products</H3>
                        <P>Manage all your products</P>
                    </div>
                    <ButtonSec className="button button-dark py-1" onClick={() => navigate("/admin/products/create")}>
                        + Add Product
                    </ButtonSec>
                </div>   
                <Filter getCategoriesList={getProductsList} type="product" />
                <Grid container spacing={2} className={`${productsList?.length === 0 ? "empty" : ""} banner-content`}>
                    <PaginatedItems itemsPerPage={12} data={productsList} type="product" getEditAndDeleteData={getEditAndDeleteDataList} />
                </Grid>
            </div>
        </AllCateProductsSec>
    );
}

export default AllProducts;