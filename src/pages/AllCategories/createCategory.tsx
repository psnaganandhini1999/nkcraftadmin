import { Grid } from "@mui/material";
import { ButtonSec, Error, H3, P, ProdCategrySec } from "../../assets/css/styledcomponents";
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { API, DOMAIN } from "../../helper/helper";

const initialContactData = {
    catName: "",
    catDes: "",
    catImg: "",
    catStatus: ""
}

type errorIntitalData = {
    catName?: string,
    catDes?: string,
    catImg?: string,
    catStatus?: string
}

function CreateCategory() {
    const [formData, setFormData ]: any = useState(initialContactData); 
    const [errorData, setErrorData ]: any = useState<errorIntitalData>({}); 
    const [formLoading, setFormLoading] = useState(false);
    const [successMsgCtn, setSuccessMsgCtn] = useState("test");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const onChange = (e: any) => {
        const {name, value} = e.target
        setFormData({...formData, [name]:value})
        setErrorData({...errorData, [name]: ""})
    }

    const onImgnChange = (e: any) => {
        const { name } = e.target
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setFormData({ ...formData, catImg: imageUrl });
            setErrorData({...errorData, [name]: ""})
        }
    }

    const validation = () => {
        let formErrors: errorIntitalData = {};
        if (!formData.catName) {  
            formErrors.catName = "Category Name is Required"
        } else if (!formData.catImg) {
            formErrors.catImg = "Category Img is Required"
        } else if (!formData.catStatus) {
            formErrors.catStatus = "Category Status is Required"
        }
        return formErrors
    }

    const onSubmit = async () => {
        const validationErrors = validation();
        setErrorData(validationErrors)
        setFormLoading(true);
        // console.log(formData, "login");
        if (Object.keys(validationErrors).length === 0) {
            const form_data: any = {
                catName: formData.catName,
                catDes: formData.catDes,
                catImg: formData.catImg,
                catStatus: formData.catStatus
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
                <div className="">
                    <H3 bigFt className="">Create Category</H3>
                    <nav aria-label="breadcrumb">
                        <ol className="breadcrumb">
                            <li className="breadcrumb-item">
                                <Link to="/admin/dashboard">Dashborad</Link>
                            </li>
                            <li className="breadcrumb-item" aria-current="page"><Link to="/admin/categories">Categories</Link></li>
                            <li className="breadcrumb-item active" aria-current="page">Create Category</li>
                        </ol>
                    </nav>
                </div>
                <div className="detailsSec p-4">
                    {/* {successMsgCtn !== "" && ( */}
                        <Error type1 className="mt-0 pt-0 fw-bold">
                            {successMsgCtn} 
                        </Error>
                    {/* )} */}
                    {error !== "" && (
                        <Error className="mt-0 pt-0 fw-bold">
                            {error}
                        </Error>
                    )}
                    <Grid container spacing={2} className="">
                        <div className="d-flex align-items-center justify-content-start">
                            <div className="iconSec me-2 mt-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#ffffff" className="bi bi-list-task" viewBox="0 0 16 16">
                                    <path fill-rule="evenodd" d="M2 2.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5V3a.5.5 0 0 0-.5-.5zM3 3H2v1h1z"/>
                                    <path d="M5 3.5a.5.5 0 0 1 .5-.5h9a.5.5 0 0 1 0 1h-9a.5.5 0 0 1-.5-.5M5.5 7a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1zm0 4a.5.5 0 0 0 0 1h9a.5.5 0 0 0 0-1z"/>
                                    <path fill-rule="evenodd" d="M1.5 7a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5zM2 7h1v1H2zm0 3.5a.5.5 0 0 0-.5.5v1a.5.5 0 0 0 .5.5h1a.5.5 0 0 0 .5-.5v-1a.5.5 0 0 0-.5-.5zm1 .5H2v1h1z"/>
                                </svg>
                            </div>
                            <H3 smFt clrBrn className="mt-2">Category Details</H3>
                        </div>
                        <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                            <div className="inputField">
                                <div className="prodtFormLabel">
                                    <label htmlFor="catName" className="form-label">Category Name <span style={{ color: "red" }}>*</span></label>
                                    <input type="text" placeholder="Enter category name" name="catName" value={formData.catName} onChange={onChange} className="w-100" />
                                </div>
                                <Error className={`${errorData.catName ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.catName}</Error>
                                <P smFt1 className="text-muted mt-0 mb-0">
                                    e.g. Silk Thread Bangles
                                </P>
                            </div>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                            <div className="inputField h-auto">
                                <div className="prodtFormLabel">
                                    <label htmlFor="catDes" className="form-label">Description</label>
                                    <textarea rows={5} cols={15} placeholder="Enter category description" value={formData.catDes} name="catDes" onChange={onChange} className="w-100" id="catDes" />
                                </div>
                                <P smFt1 className="text-muted mt-0 mb-0">
                                    Brief description about the category
                                </P>
                            </div>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                            <div className="inputField h-auto">
                                <div className="prodtFormLabel">
                                    <label htmlFor="catImg" className="form-label">Category Image <span style={{ color: "red" }}>*</span></label>
                                    <input type="file" name="catImg" accept="image/*" onChange={onImgnChange} className="w-100" />
                                </div>
                                <Error className={`${errorData.catImg ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.catImg}</Error>
                            </div>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                            <div className="inputField h-auto">
                                <label htmlFor="catStatus" className="form-label w-100">Status <span style={{ color: "red" }}>*</span></label>
                                <div className="form-check w-25 d-inline-block">
                                    <input className="form-check-input me-1" type="radio" name="catStatus" value="Active" id="flexRadioDefault1" onChange={onChange} checked={formData.catStatus === 'Active'} />
                                    <span></span>
                                    <label className="form-check-label" htmlFor="flexRadioDefault1">
                                        Active
                                    </label>
                                </div>
                                <div className="form-check w-25 d-inline-block">
                                    <input className="form-check-input me-1" type="radio" name="catStatus" value="Inactive" id="flexRadioDefault2" onChange={onChange} checked={formData.catStatus === 'Inactive'} />
                                    <span></span>
                                    <label className="form-check-label" htmlFor="flexRadioDefault2">
                                        Inactive
                                    </label>
                                </div>
                                <Error className={`${errorData.catStatus ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.catStatus}</Error>
                            </div>
                        </Grid>
                        <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                            <ButtonSec className="button button-primary w-100" onClick={onSubmit} type='submit'>{formLoading ? "LOADING..." : "Create Category"}</ButtonSec>
                        </Grid>
                    </Grid>
                </div>
            </div>
        </ProdCategrySec>
    );
}

export default CreateCategory;