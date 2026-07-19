import { Grid } from "@mui/material";
import { BannerSection, ButtonSec, Error, H1, H3, H5, Img, P, ProdCategrySec, SuccessErrorSec } from "../../assets/css/styledcomponents";
import bgimg from "../../assets/images/bgimg.png";
import heart from "../../assets/images/icons/heart.png";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { API, DOMAIN } from "../../helper/helper";

const initialContactData = {
    catName: "",
    catDes: "",
    catImg: ""
}

type errorIntitalData = {
    catName?: string,
    catDes?: string,
    catImg?: string,
}

function CreateProduct() {
    const [formData, setFormData ]: any = useState(initialContactData); 
    const [errorData, setErrorData ]: any = useState<errorIntitalData>({}); 
    const [formLoading, setFormLoading] = useState(false);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [successMsgCtn, setSuccessMsgCtn] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const onChange = (e: any) => {
        const {name, value} = e.target
        setFormData({...formData, [name]:value})
        setErrorData({...errorData, [name]: ""})
    }

    const validation = () => {
        let formErrors: errorIntitalData = {};
        if (!formData.catName) {  
            formErrors.catName = "catName is Required"
        } else if (!formData.catImg) {
            formErrors.catImg = "catImg is Required"
        }
        return formErrors
    }

    const onSubmit = async () => {
        const validationErrors = validation();
        setErrorData(validationErrors)
        setFormLoading(true);
        if (Object.keys(validationErrors).length === 0) {
            const form_data: any = {
                catName: formData.catName,
                catDes: formData.catDes,
                catImg: formData.catImg,
            }
            // console.log(form_data, "login");
            try {
                const { data } = await axios.post(DOMAIN + API.CREATE_CATEGORY, form_data, {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                });
                if (data) {
                    setFormLoading(false)
                    setFormData(initialContactData)
                    console.log(data);
                    setSuccessMsgCtn(data?.message);
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('user', JSON.stringify(data?.user));
                    setTimeout(() => {
                        setSuccessMsgCtn("");
                        navigate("/");
                    }, 1500);
                }
            } catch (err: any) {
                // console.error("Error in sending message:", err);
                setError(err.response?.data?.message || 'Registration failed');
            } finally {
                setFormLoading(false);
            }
        }
    }
    
    return (
        <ProdCategrySec>
            <div className="prodCategryCtn">
                <div className="mb-0">
                    <H3 bigFt className="">Create Product</H3>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link to="/admin/dashboard">Dashborad</Link>
                            </li>
                            <li className="breadcrumb-item" aria-current="page"><Link to="/admin/products">Products</Link></li>
                            <li className="breadcrumb-item active" aria-current="page">Create Product</li>
                        </ol>
                    </nav>
                </div>
                <div className="">
                    {successMsgCtn !== "" && (
                        <Error type1 className="mt-0 pt-0 fw-bold">
                            {successMsgCtn && successMsgCtn} 
                        </Error>
                    )}
                    {error !== "" && (
                        <Error className="mt-0 pt-0 fw-bold">
                            {error && error}
                        </Error>
                    )}
                    <Grid container spacing={2} className="">
                        <Grid size={{ xs: 12, sm: 12, md: 6 }} className="detailsSec p-4">
                            <div className="d-flex align-items-center justify-content-start mb-4">
                                <div className="iconSec me-2 mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#ffffff" className="bi bi-list-task" viewBox="0 0 16 16">
                                        <path fill-rule="evenodd" d="M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1z"/>
                                        <path d="M5 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M5.5 7a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1zm0 4a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1z"/>
                                        <path fill-rule="evenodd" d="M1.5 7a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5zM2 7h1v1H2zm0 3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm1 .5H2v1h1z"/>
                                    </svg>
                                </div>
                                <H3 smFt clrBrn className="">Product Information</H3>
                            </div>
                            <Grid container spacing={2} className="">
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="pdtName" className="form-label">Product Name <span style={{ color: "red" }}>*</span></label>
                                            <input type="text" placeholder="Enter category name" name="pdtName" value={formData.pdtName} onChange={onChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.pdtName ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtName}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            e.g. Silk Thread Bangles
                                        </P>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="catName" className="form-label">Category <span style={{ color: "red" }}>*</span></label>
                                            <select name="catName" value={formData.catName} onChange={onChange} className="w-100">
                                                <option value="">Select Category</option>
                                                <option value="Category 1">Category 1</option>
                                                <option value="Category 2">Category 2</option>
                                                <option value="Category 3">Category 3</option>
                                            </select>
                                        </div>
                                        <Error className={`${errorData.catName ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.catName}</Error>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="pdtPrice" className="form-label">Price <span style={{ color: "red" }}>*</span></label>
                                            <input type="text" placeholder="Enter Price" name="pdtPrice" value={formData.pdtPrice} onChange={onChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.pdtPrice ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtPrice}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            e.g. 299
                                        </P>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="sku" className="form-label">SKU (Stock Keeping Unit)</label>
                                            <input type="text" placeholder="Enter SKU (optional)" name="sku" value={formData.sku} onChange={onChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.sku ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.sku}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            Unique product identifier
                                        </P>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField h-auto">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="pdtDes" className="form-label">Description</label>
                                            <textarea rows={5} cols={15} placeholder="Enter category description" value={formData.pdtDes} name="pdtDes" onChange={onChange} className="w-100" id="pdtDes" />
                                        </div>
                                        <Error className={`${errorData.sku ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.sku}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            Detailed description about the product
                                        </P>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField h-auto">
                                        <label htmlFor="catImg" className="form-label w-100">Status <span style={{ color: "red" }}>*</span></label>
                                        <div className="form-check w-50 d-inline-block">
                                            <input className="form-check-input me-1" type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                                            <label className="form-check-label" htmlFor="flexRadioDefault1">
                                                Active
                                            </label>
                                        </div>
                                        <div className="form-check w-50 d-inline-block">
                                            <input className="form-check-input me-1" type="radio" name="flexRadioDefault" id="flexRadioDefault2" />
                                            <label className="form-check-label" htmlFor="flexRadioDefault2">
                                                Inactive
                                            </label>
                                        </div>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <ButtonSec className="button button-primary w-100" onClick={onSubmit} type='submit'>{formLoading ? "LOADING..." : "Create Category"}</ButtonSec>
                                </Grid>
                            </Grid>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 6 }} className="">
                            <Grid container spacing={2} className="detailsSec p-4 mb-3">
                                <div className="d-flex align-items-center justify-content-start">
                                    <div className="iconSec me-2 mt-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#ffffff" className="bi bi-list-task" viewBox="0 0 16 16">
                                            <path fill-rule="evenodd" d="M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1z"/>
                                            <path d="M5 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M5.5 7a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1zm0 4a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1z"/>
                                            <path fill-rule="evenodd" d="M1.5 7a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5zM2 7h1v1H2zm0 3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm1 .5H2v1h1z"/>
                                        </svg>
                                    </div>
                                    <H3 smFt clrBrn className="">Product Images <span style={{ color: "red" }}>*</span></H3>
                                </div>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField h-auto">
                                        <div className="prodtFormLabel">
                                            <input type="file" name="pdtImg" value={formData.pdtImg} onChange={onChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.pdtImg ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtImg}</Error>
                                    </div>
                                </Grid>
                            </Grid>
                            <Grid container spacing={2} className="detailsSec p-4 mb-3">
                                <div className="d-flex align-items-center justify-content-start">
                                    <div className="iconSec me-2 mt-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#ffffff" className="bi bi-list-task" viewBox="0 0 16 16">
                                            <path fill-rule="evenodd" d="M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1z"/>
                                            <path d="M5 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M5.5 7a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1zm0 4a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1z"/>
                                            <path fill-rule="evenodd" d="M1.5 7a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5zM2 7h1v1H2zm0 3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm1 .5H2v1h1z"/>
                                        </svg>
                                    </div>
                                    <H3 smFt clrBrn className="">Product Details</H3>
                                </div>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="catName" className="form-label">Category Name <span style={{ color: "red" }}>*</span></label>
                                            <input type="text" placeholder="Enter category name" name="catName" value={formData.catName} onChange={onChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.catName ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.catName}</Error>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField h-auto">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="catDes" className="form-label">Description</label>
                                            <textarea rows={5} cols={15} placeholder="Enter category description" value={formData.catDes} name="catDes" onChange={onChange} className="w-100" id="catDes" />
                                        </div>
                                    </div>
                                </Grid>
                                
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField h-auto">
                                        <label htmlFor="catImg" className="form-label w-100">Status <span style={{ color: "red" }}>*</span></label>
                                        <div className="form-check w-50 d-inline-block">
                                            <input className="form-check-input me-1" type="radio" name="flexRadioDefault" id="flexRadioDefault1" />
                                            <label className="form-check-label" htmlFor="flexRadioDefault1">
                                                Active
                                            </label>
                                        </div>
                                        <div className="form-check w-50 d-inline-block">
                                            <input className="form-check-input me-1" type="radio" name="flexRadioDefault" id="flexRadioDefault2" />
                                            <label className="form-check-label" htmlFor="flexRadioDefault2">
                                                Inactive
                                            </label>
                                        </div>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <ButtonSec className="button button-primary w-100" onClick={onSubmit} type='submit'>{formLoading ? "LOADING..." : "Create Category"}</ButtonSec>
                                </Grid>
                            </Grid>
                        </Grid>
                    </Grid>
                </div>
            </div>
        </ProdCategrySec>
    );
}

export default CreateProduct;