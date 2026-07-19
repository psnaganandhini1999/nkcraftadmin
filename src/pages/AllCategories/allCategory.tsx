import { Grid } from "@mui/material";
import { AllCateProductsSec, H3, Img, } from "../../assets/css/styledcomponents";
import heart from "../../assets/images/icons/heart.png";
import ItemsList from "../AllProducts/itemsList";
// import Slider from "react-slick";

function AllCategories() {

    const allCateList = [
        { catName: "Slik Thread Bangles", catDec: "", catImg: "", path: "slikthreadbangles" },
        { catName: "Glass Bangles", catDec: "", catImg: "", path: "glassbangles" },
        { catName: "Slik Thread Jhumkas", catDec: "", catImg: "", path: "slikthreadjhumkas" },
        { catName: "Kundan Studs", catDec: "", catImg: "", path: "kundanstuds" },
        { catName: "Kundan Hair Bands", catDec: "", catImg: "", path: "kundanhairbands" },
        { catName: "Center Clips", catDec: "", catImg: '', path: "centerclips" },
    ]

    return (
        <AllCateProductsSec className="">
            <div className="container-fluid bg-white">                
                <div className="text-center">
                    <H3 bigFt className="pt-3 pt-md-4 pb-3 pb-md-2">Shop by Category</H3>
                    <Img src={heart} alt="img" className="size120pxauto" />
                </div>
                <Grid container spacing={2} className="banner-content">
                    <ItemsList currentItems={allCateList} type="category" />
                    {/* <PaginatedItems itemsPerPage={8} data={allCateList} type="category" /> */}
                </Grid>
            </div>
        </AllCateProductsSec>
    );
}

export default AllCategories;