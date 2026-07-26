import { Grid } from "@mui/material";
import { ButtonSec, Error, H3, Img, P, ProdCategrySec } from "../../assets/css/styledcomponents";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { API, DOMAIN } from "../../helper/helper";
import { uploadToCloudinary } from '../../helper/uploadHelper';
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { showError, showSuccess } from "../../utils/toast";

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
    const navigate = useNavigate();
    const params: any = useParams();
    const [ id ]: any = useState(params?.id || "");
    const [ previewImage, setPreviewImage ] = useState("");
    const fileInputRef: any = useRef(null);

    // console.log(params?.id);
    
    useEffect(() => {
        if (id !== "") {
            getFetchEditData();
        }
    }, [id])

    const getFetchEditData = async () => {
        const { data } = await axios.get(`${DOMAIN + API.GET_CATEGORY_BY_ID + "/" + id}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        // console.log(data);
        if (data?.success) {
            setFormData(data?.data);
            setPreviewImage(data?.data?.catImg);
        }
    }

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
            setFormData({ ...formData, catImg: file });
            setPreviewImage(imageUrl);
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
        // console.log(formData, "login");
        if (Object.keys(validationErrors).length === 0) {
            setFormLoading(true);
            const token = localStorage.getItem('token');
            let url: any = [];
            if (formData.catImg !== "") {
                const filterData = previewImage?.includes("blob");
                console.log(formData.catImg, "login", filterData);
                if (filterData) {
                    url = await uploadToCloudinary(formData.catImg, token);
                    console.log(url);
                } else {
                    url = formData?.catImg
                }
            }
            const form_data: any = {
                catName: formData.catName,
                catDes: formData.catDes,
                catImg: url === 0 ? "" : url,
                catStatus: formData.catStatus
            }
            // console.log(form_data, "login");
            try {
                if (id !== "") {
                    const { data } = await axios.put(`${DOMAIN + API.UPDATE_CATEGORY_BY_ID + "/" + id}`, form_data, {
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
                    });
                    // console.log(data);
                    if (data?.success) {
                        // console.log(data);
                        setTimeout(() => {
                            setFormLoading(false);
                        }, 500);
                        setTimeout(() => {
                            setFormData(initialContactData);
                            navigate("/admin/categories");
                            showSuccess(data?.message);
                        }, 1000);
                    }
                } else {
                    const { data } = await axios.post(DOMAIN + API.CREATE_CATEGORY, form_data, {
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
                    });
                    if (data?.success) {
                        // console.log(data);
                        setTimeout(() => {
                            setFormLoading(false);
                        }, 500);
                        setTimeout(() => {
                            setFormData(initialContactData);
                            navigate("/admin/categories");
                            showSuccess(data?.message);
                        }, 1000);
                    }
                }
            } catch (err: any) {
                // console.error("Error in sending message:", err);
                showError(err.response?.data?.message || 'Registration failed');
                setFormLoading(false);
            }
        }
    }
    
    const removeImage = () => {
        setPreviewImage("");
        setFormData({ ...formData, catImg: null });
        fileInputRef.current.value = "";
        setTimeout(() => {
            console.log(previewImage, formData.catImg);
        }, 1000)
        
    }

    return (
        <ProdCategrySec>
            <div className="prodCategryCtn">
                <div className="d-flex align-items-center justify-content-between">
                    <div className="">
                        <H3 bigFt className="">{id !== "" ? "Edit Category" : "Create Category"}</H3>
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb">
                                <li className="breadcrumb-item">
                                    <Link to="/admin/dashboard">Dashborad</Link>
                                </li>
                                <li className="breadcrumb-item" aria-current="page"><Link to="/admin/categories">Categories</Link></li>
                                <li className="breadcrumb-item active" aria-current="page">{id !== "" ? "Edit Category" : "Create Category"}</li>
                            </ol>
                        </nav>
                    </div>
                    <ButtonSec className="button button-outline-dark py-1 px-3" onClick={() => navigate("/admin/categories")}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#b2666c" className="bi bi-arrow-left me-2 mb-1" viewBox="0 0 16 16">
                        <path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
                        </svg>
                        Back to Categories
                    </ButtonSec>
                </div> 
                <div className="detailsSec p-4">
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
                                    <input type="file" name="catImg" accept="image/*" onChange={onImgnChange} className="w-100" ref={fileInputRef} />
                                </div>
                                <Error className={`${errorData.catImg ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.catImg}</Error>
                                {previewImage !== "" && (
                                    <div className="mt-3 border rounded d-inline-block p-1 position-relative" onClick={() => removeImage()}>
                                        <Img src={previewImage} alt="image" className="size80px" />
                                        <HighlightOffIcon className="close"/>
                                    </div>
                                )}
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
                            {id !== "" ? (
                                <ButtonSec className="button button-dark rounded" onClick={onSubmit} type='submit'>{formLoading ? "LOADING..." : "Update Category"}</ButtonSec>
                            ) : (
                                <ButtonSec className="button button-dark rounded" onClick={onSubmit} type='submit'>{formLoading ? "LOADING..." : "Create Category"}</ButtonSec>
                            )}
                            {id === "" && (
                                <ButtonSec className="button button-outline-dark rounded px-5 py-2" onClick={() => setFormData(initialContactData)} type='button'>Reset</ButtonSec>
                            )}
                        </Grid>
                    </Grid>
                </div>
            </div>
        </ProdCategrySec>
    );
}

export default CreateCategory;