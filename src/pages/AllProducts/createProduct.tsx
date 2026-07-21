import { FormControl, Grid, MenuItem, OutlinedInput, Select, SelectChangeEvent, useTheme } from "@mui/material";
import { ButtonSec, Error, H3, P, ProdCategrySec } from "../../assets/css/styledcomponents";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API, DOMAIN } from "../../helper/helper";
import { getAllCategories } from "../AllCategories/getCategoriesData";

const initialContactData = {
    pdtName: "",
    pdtDes: "",
    pdtPrice: "",
    pdtSku: "",
    pdtImages: "",
    category: "",
    pdtDiscount: "",
    pdtStock: "",
    pdtColors: "",
    pdtSizes: "",
    pdtTags: "",
    pdtStatus: ""
}

type errorIntitalData = {
    pdtName?: string,
    pdtDes?: string,
    pdtPrice?: string,
    pdtSku?: string,
    pdtImages?: string,
    category?: string,
    pdtDiscount?: string,
    pdtStock?: string,
    pdtColors?: string,
    pdtSizes?: string,
    pdtTags?: string,
    pdtStatus?: string
}

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

const sizes = [ 'Free Size', '2.4', '2.6', '2.8', '2.10', '1.10', '1.12', '1.14', '1.18', '2.0', '2.2',
];

const tags = [ 'bangles', 'silk thread bangle', 'silk thread', 'raindrops', 'hairband', 'hairclips', 'stud', 'jhumkas', 'headband', 'glass', 'glass bangle',
];

function CreateProduct() {
    const [formData, setFormData ]: any = useState(initialContactData); 
    const [errorData, setErrorData ]: any = useState<errorIntitalData>({}); 
    const [formLoading, setFormLoading] = useState(false);
    const [successMsgCtn, setSuccessMsgCtn] = useState("");
    const [error, setError] = useState("");
    const [ categoryList, setCategoryList ]: any = useState([]);
    const [ productSizes, setProductSizes ]: any = useState([]);
    const [ productTags, setProductTags ]: any = useState([]);
    const navigate = useNavigate();
    const paramsData: any = useParams();
    const [ id ]: any = useState(paramsData?.id || "")
    // console.log(paramsData?.id);
    const params = {
        search: "",
        status: ""
    }
    
    useEffect(() => {
        if (id !== "") {
            getFetchEditData();
        }
    }, [id])

    const getFetchEditData = async () => {
        const { data } = await axios.get(`${DOMAIN + API.GET_PRODUCT_BY_ID + "/" + id}`, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        // console.log(data?.data?.pdtSizes);
        if (data?.success) {
            setFormData(data?.data);
            setProductSizes(data?.data?.pdtSizes);
            setProductTags(data?.data?.pdtTags);
        }
    }

    useEffect(() => {
        fetchGetAllCategories(params);
    }, [])

    const fetchGetAllCategories = async (params: any) => {
        const catData = await getAllCategories(params);
        setCategoryList(catData);
        // console.log(catData);
    }
    const onChange = (e: any) => {
        const {name, value} = e.target;
        // console.log(name, value);
        setFormData({...formData, [name]:value})
        setErrorData({...errorData, [name]: ""})
    }

    const onImgnChange = (e: any) => {
        const { name } = e.target
        const file = e.target.files[0];
        if (file) {
            const imageUrl = URL.createObjectURL(file);
            setFormData({ ...formData, pdtImages: imageUrl });
            setErrorData({...errorData, [name]: ""})
        }
    }

    const validation = () => {
        let formErrors: errorIntitalData = {};
        if (!formData.pdtName) {  
            formErrors.pdtName = "Product Name is Required"
        } else if (!formData.category) {  
            formErrors.category = "Category is Required"
        } else if (!formData.pdtPrice) {
            formErrors.pdtPrice = "Product Price is Required"
        } else if (!formData.pdtSku) {
            formErrors.pdtSku = "Product SKU is Required"
        } else if (!formData.pdtDes) {  
            formErrors.pdtDes = "Product Description is Required"
        } else if (!formData.pdtImages) {
            formErrors.pdtImages = "Product Images is Required"
        } else if (!formData.pdtPrice) {
            formErrors.pdtPrice = "Product Price is Required"
        } else if (!formData.pdtStock) {  
            formErrors.pdtStock = "Product Stock is Required"
        } else if (productSizes?.length === 0) {  
            formErrors.pdtSizes = "Product Sizes is Required"
        } else if (!formData.pdtColors) {
            formErrors.pdtColors = "Product Colors is Required"
        } else if (productTags?.length === 0) {  
            formErrors.pdtTags = "Product Tags is Required"
        } else if (!formData.pdtStatus) {
            formErrors.pdtStatus = "Product Status is Required"
        }
        return formErrors
    }

    const onSubmit = async () => {
        const validationErrors = validation();
        setErrorData(validationErrors);
        // console.log(formData, "login");
        if (Object.keys(validationErrors).length === 0) {
            setFormLoading(true);
            // const cateData = categoryList?.filter((it: any) => it._id === formData?.category);
            // console.log(cateData);
            
            const form_data: any = {
                pdtName: formData?.pdtName,
                category: formData?.category,
                pdtDes: formData?.pdtDes,
                pdtImages: formData?.pdtImages,
                pdtPrice: formData?.pdtPrice,
                pdtSku: formData?.pdtSku,
                // pdtDiscount: formData?.pdtDiscount,
                pdtStock: formData?.pdtStock,
                pdtColors: formData?.pdtColors,
                pdtSizes: productSizes,
                pdtTags: productTags,
                pdtStatus: formData?.pdtStatus
            }
            // console.log(form_data, "login");
            try {
                if (id !== "") {
                    const { data } = await axios.put(`${DOMAIN + API.UPDATE_PRODUCT_BY_ID + "/" + id}`, form_data, {
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
                    });
                     if (data?.success) {
                         setFormLoading(false)
                        setFormData(initialContactData)
                        // console.log(data);
                        setSuccessMsgCtn(data?.message);
                        setTimeout(() => {
                            setSuccessMsgCtn("");
                            navigate("/admin/products");
                        }, 1500);
                    }
                } else {
                    const { data } = await axios.post(DOMAIN + API.CREATE_PRODUCT, form_data, {
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
                    });
                    if (data?.success) {
                        setFormLoading(false)
                        setFormData(initialContactData)
                        // console.log(data);
                        setSuccessMsgCtn(data?.message);
                        setTimeout(() => {
                            setSuccessMsgCtn("");
                            navigate("/admin/products");
                        }, 1500);
                    }
                }
            } catch (err: any) {
                // console.error("Error in sending message:", err);
                setError(err.response?.data?.message || 'Registration failed');
            } finally {
                setFormLoading(false);
            }
        }
    }
    
    const handleChange = (e: any, type: any) => {
        const { value } = e.target;
        // console.log(value);
        if (type === "size") {
            setProductSizes(
            // On autofill we get a stringified value.
            typeof value === 'string' ? value.split(',') : value,
            );
        } else if (type === "tag") {
            setProductTags(typeof value === 'string' ? value.split(',') : value,)
        }
    };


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
                                            <input type="text" placeholder="Enter product name" name="pdtName" value={formData.pdtName} onChange={onChange} className="w-100" />
                                        </div>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            e.g. Silk Thread Bangles
                                        </P>
                                        <Error className={`${errorData.pdtName ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtName}</Error>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="category" className="form-label">Category <span style={{ color: "red" }}>*</span></label>
                                            <select name="category" value={formData.category} onChange={onChange} className="w-100 statusSec">
                                                <option value="">Select Category</option>
                                                {categoryList && categoryList?.map((cat: any, i: any) => {
                                                    return <option key={i} value={cat?._id}>{cat?.catName}</option>
                                                })}
                                            </select>
                                        </div>
                                        <Error className={`${errorData.category ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.category}</Error>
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
                                            <label htmlFor="pdtSku" className="form-label">SKU (Stock Keeping Unit)</label>
                                            <input type="text" placeholder="Enter SKU (optional)" name="pdtSku" value={formData.pdtSku} onChange={onChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.pdtSku ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtSku}</Error>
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
                                        <Error className={`${errorData.pdtDes ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtDes}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            Detailed description about the product
                                        </P>
                                    </div>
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
                                            <input type="file" name="pdtImages" accept="image/*" onChange={onImgnChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.pdtImages ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtImages}</Error>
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
                                            <label htmlFor="pdtStock" className="form-label">Stock Quantity <span style={{ color: "red" }}>*</span></label>
                                            <input type="text" placeholder="Enter Stock Quantity" name="pdtStock" value={formData.pdtStock} onChange={onChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.pdtStock ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtStock}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            e.g. 50
                                        </P>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="pdtSizes" className="form-label">Sizes <span style={{ color: "red" }}>*</span></label>
                                            <FormControl sx={{ width: "100%", }}>
                                                <Select
                                                    multiple
                                                    displayEmpty
                                                    value={ productSizes}
                                                    onChange ={(e) => handleChange(e, "size")}
                                                    input={<OutlinedInput />}
                                                    className="multipleSelect w-100"
                                                    renderValue={(selected) => {
                                                        if (selected.length === 0) {
                                                        return <>Enter Product Sizes</>;
                                                        }

                                                        return selected.join(', ');
                                                    }}
                                                    MenuProps={MenuProps}
                                                    >
                                                    {sizes.map((name) => (
                                                        <MenuItem
                                                        key={name}
                                                        value={name}
                                                        >
                                                        {name}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </div>
                                        <Error className={`${errorData.pdtSizes ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtSizes}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            e.g. 2.4, 2.6, 2.8
                                        </P>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="pdtColors" className="form-label">Colors <span style={{ color: "red" }}>*</span></label>
                                            <input type="text" placeholder="Enter Color" name="pdtColors" value={formData.pdtColors} onChange={onChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.pdtColors ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtColors}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            e.g. pink, green
                                        </P>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="pdtTags" className="form-label">Tags <span style={{ color: "red" }}>*</span></label>
                                            <FormControl sx={{ width: "100%", }}>
                                                <Select
                                                    multiple
                                                    displayEmpty
                                                    value={ productTags }
                                                    onChange ={(e) => handleChange(e, "tag")}
                                                    input={<OutlinedInput />}
                                                    className="multipleSelect w-100"
                                                    renderValue={(selected) => {
                                                        if (selected.length === 0) {
                                                        return <>Enter Tags</>;
                                                        }

                                                        return selected.join(', ');
                                                    }}
                                                    MenuProps={MenuProps}
                                                    >
                                                    {tags.map((name) => (
                                                        <MenuItem
                                                        key={name}
                                                        value={name}
                                                        >
                                                        {name}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                        </div>
                                        <Error className={`${errorData.pdtTags ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtTags}</Error>
                                        <P smFt1 className="text-muted mt-0 mb-0">
                                            e.g. bangle, silk thread, handmade
                                        </P>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField h-auto">
                                        <label htmlFor="pdtStatus" className="form-label w-100">Status <span style={{ color: "red" }}>*</span></label>
                                        <div className="form-check w-50 d-inline-block">
                                            <input className="form-check-input me-1" type="radio" name="pdtStatus" value="Active" id="flexRadioDefault1" onChange={onChange} checked={formData.pdtStatus === 'Active'}  />
                                            <span></span>
                                            <label className="form-check-label" htmlFor="flexRadioDefault1">
                                                Active
                                            </label>
                                        </div>
                                        <div className="form-check w-50 d-inline-block">
                                            <input className="form-check-input me-1" type="radio" name="pdtStatus" value="Inactive" id="flexRadioDefault2" onChange={onChange} checked={formData.pdtStatus === 'Inactive'} />
                                            <span></span>
                                            <label className="form-check-label" htmlFor="flexRadioDefault2">
                                                Inactive
                                            </label>
                                        </div>
                                        <Error className={`${errorData.pdtStatus ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtStatus}</Error>
                                    </div>
                                </Grid>
                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    {id !== "" ? (
                                        <ButtonSec className="button button-dark rounded" onClick={onSubmit} type='submit'>{formLoading ? "LOADING..." : "Update Product"}</ButtonSec>
                                    ) : (
                                        <ButtonSec className="button button-dark rounded" onClick={onSubmit} type='submit'>{formLoading ? "LOADING..." : "Create Product"}</ButtonSec>
                                    )}
                                    {id === "" && (
                                        <ButtonSec className="button button-outline-dark rounded px-5 py-2" onClick={() => setFormData(initialContactData)} type='button'>Reset</ButtonSec>
                                    )}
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