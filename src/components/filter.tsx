import { AllCateProductsSec, Img } from "../assets/css/styledcomponents";
import search from "../assets/images/header/search.svg";
import { useEffect, useState } from "react";
import { getAllCategories } from "../pages/AllCategories/getCategoriesData";

function Filter({ getCategoriesList, type }: any) {
    const [ statusData, setStatusData ]: any = useState("");
    const [ searchData, setSearchData ]: any = useState("");
    const [ categoryName, setCategoryName ]: any = useState("");
    const [ categoryList, setCategoryList ]: any = useState([]);
    const params = {
        search: "",
        status: ""
    }

    useEffect(() => {
        fetchGetAllCategories(params);
    }, [])

    const fetchGetAllCategories = async (params: any) => {
        const catData = await getAllCategories(params);
        setCategoryList(catData);
    }

    const onChange = (e: any, type: any) => {
        const {value} = e.target;
        if (type === "search") {
            setSearchData(value);
            const search = value !== "" ? value : ""
            const data = statusData === "Active" ? "Active" : "Inactive";
            const cate = categoryName !== "" ? categoryName : "";
            getCategoriesList({ search, status: data, category: cate })
        } else if (type === "status") {
            setStatusData(value);
            const stsData = value !== "" ? value : ""
            const srchData = searchData !== "" ? searchData : ""
            const cate = categoryName !== "" ? categoryName : "";
            getCategoriesList({ search: srchData, status: stsData, category: cate  })
        } else if (type === "category") {
            setCategoryName(value);
            const cate = value !== "" ? value : ""
            const srchData = searchData !== "" ? searchData : "";
            const data = statusData === "Active" ? "Active" : "Inactive";
            getCategoriesList({ search: srchData, status: data, category: cate })
        }
        // console.log(value, searchData);
    }

    return (
        <AllCateProductsSec className="filterSec"> 
            <div className="d-flex align-items-center justify-content-between">
                <div className="searchSec">
                    <input type="text" placeholder={`${type === "product" ? "Search Products..." : type === "customer" ? "Search Customers..." : type === "order" ? "Search Orders..." : "Search Categories..."}`} value={searchData} onChange={(e) => onChange(e, "search")}  className="w-100"/>
                    <Img src={search} alt="search" />
                </div>
                {type === "product" && (
                    <select name="status" value={categoryName} onChange={(e) => onChange(e, "category")} className="w-25 statusSec">
                        <option value="">All Categories</option>
                        {categoryList && categoryList?.map((cat: any, i: any) => {
                            return <option key={i} value={cat?._id}>{cat?.catName}</option>
                        })}
                    </select>
                )}
                {type !== "order" && (
                    <select name="status" value={statusData} onChange={(e) => onChange(e, "status")} className="w-25 statusSec">
                        <option value="">All Status</option>
                        <option value={"Active"}>Active</option>
                        <option value="Inactive">Inactive</option>
                    </select>
                )}
            </div>
        </AllCateProductsSec>
    );
}

export default Filter;