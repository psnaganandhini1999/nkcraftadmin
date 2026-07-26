import { FormControl, Grid, MenuItem, OutlinedInput, Select } from "@mui/material";
import { ButtonSec, Error, H3, Img, P, ProdCategrySec } from "../../assets/css/styledcomponents";
import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API, DOMAIN } from "../../helper/helper";
import { getAllCategories } from "../AllCategories/getCategoriesData";
import { uploadToCloudinary } from "../../helper/uploadHelper";
import HighlightOffIcon from '@mui/icons-material/HighlightOff';
import { showError, showSuccess } from "../../utils/toast";

const initialContactData = {
    pdtName: "",
    pdtDes: "",
    pdtImages: "",
    category: "",
    pdtColors: "",
    pdtTags: "",
    pdtStatus: ""
}

type errorIntitalData = {
    pdtName?: string,
    pdtDes?: string,
    metaData?: string,
    pdtImages?: string,
    category?: string,
    pdtDiscount?: string,
    pdtColors?: string,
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
    const [ formData, setFormData ]: any = useState(initialContactData); 
    const [ metaData, setMetaData ]: any = useState([]);
    const [ errorData, setErrorData ]: any = useState<errorIntitalData>({}); 
    const [ formLoading, setFormLoading ] = useState(false);
    const [ categoryList, setCategoryList ]: any = useState([]);
    const [ productTags, setProductTags ]: any = useState([]);
    const [ previewImages, setPreviewImages ] = useState([]);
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
        // console.log(data?.data);
        if (data?.success) {
            setFormData(data?.data);
            setPreviewImages(data?.data?.pdtImages);
            setMetaData(data?.data?.metaData);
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
        const files = Array.from(e.target.files);
        if (files) {
            setFormData({ ...formData, pdtImages: [...files] });
            setErrorData({...errorData, [name]: ""})
            let imageUrls: any = [];
            if (files.map((file: any) => {
                const url = URL.createObjectURL(file);
                imageUrls.push(url);
            }))
            // console.log(imageUrls);
            setPreviewImages(imageUrls);
        }
        e.target.value = null;
    }

    const validation = () => {
        let formErrors: errorIntitalData = {};
        const isMetaDataValid =
            metaData.length > 0 &&
            metaData.every(
                (item: any) =>
                item.size &&
                Number(item.price) > 0 &&
                Number(item.stock) >= 0 &&
                item.price !== "" &&
                item.stock !== ""
            );
        if (!formData.pdtName) {  
            formErrors.pdtName = "Product Name is Required"
        } else if (!formData.category) {  
            formErrors.category = "Category is Required"
        } else if (!formData.pdtDes) {  
            formErrors.pdtDes = "Product Description is Required"
        } else if (!metaData || metaData.length === 0) {
            formErrors.metaData = "Please select at least one size";
        } else if (!isMetaDataValid) {
            formErrors.metaData = "Please enter valid price and stock for all selected sizes"
        } else if (formData.pdtImages?.length === 0) {
            formErrors.pdtImages = "Product Images is Required"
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
        // console.log(formData, "login", metaData, validationErrors);
        if (Object.keys(validationErrors).length === 0) {
            setFormLoading(true);
            const token = localStorage.getItem('token');
            let uploadedUrls = [];
             // Upload files if any
            if (formData.pdtImages.length > 0) {
                for (const file of formData.pdtImages) {
                    const filterData = previewImages?.filter((it: any) => it.includes("blob"));
                    // console.log(formData.pdtImages, "login", filterData);
                    if (filterData?.length > 0) {
                        const url = await uploadToCloudinary(file, token);
                        uploadedUrls.push(url);
                    } else {
                        uploadedUrls = formData?.pdtImages
                    }
                }
            }
            const form_data: any = {
                pdtName: formData?.pdtName,
                category: formData?.category,
                pdtDes: formData?.pdtDes,
                pdtImages: uploadedUrls,
                metaData,
                pdtColors: formData?.pdtColors,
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
                        setTimeout(() => {
                            setFormLoading(false);
                        }, 500);
                        setTimeout(() => {
                            setFormData(initialContactData);
                            navigate("/admin/products");
                            showSuccess(data?.message);
                        }, 1000);
                    }
                } else {
                    const { data } = await axios.post(DOMAIN + API.CREATE_PRODUCT, form_data, {
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
                    });
                    if (data?.success) {
                        setTimeout(() => {
                            setFormLoading(false);
                        }, 500);
                        setTimeout(() => {
                            setFormData(initialContactData);
                            navigate("/admin/products");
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
    
    const handleChange = (e: any, type: any) => {
        const { value } = e.target;
        // console.log(value);
        if (type === "size") {
            const selectedSizes = e.target.value;
            setMetaData((prev: any) => {
                return selectedSizes.map((size: any) => {
                    const existingSize = prev.find(
                        (item: any) => item.size === size
                    );
                    return (
                        existingSize || {
                            size,
                            price: "",
                            stock: "",
                        }
                    );
                });
            });
        } else if (type === "tag") {
            setProductTags(typeof value === 'string' ? value.split(',') : value,)
        }
    };

    const removeImage = (index: any) => {
        setPreviewImages((prevImages) =>
            prevImages.filter((_, i) => i !== index)
        );
        // console.log(index, previewImages);    
    }

    const updateMetaData = ( index: any, field: any, value: any ): any => {
        setMetaData((prev: any) =>
            prev.map((item: any, i: any) =>
            i === index
                ? {
                    ...item,
                    [field]: value,
                }
                : item
            )
        );
    };

    const removeSize = (index: any) => {
        setMetaData((prev: any) =>
            prev.filter((_: any, i: any) => i !== index)
        );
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

                                <Grid size={{ xs: 12, sm: 12, md: 12 }} className="">
                                    <div className="inputField">
                                        <div className="prodtFormLabel">
                                            <label htmlFor="pdtSizes" className="form-label">Size & Pricing <span style={{ color: "red" }}>*</span></label>
                                            <FormControl sx={{ width: "100%", }}>
                                                <Select
                                                    multiple
                                                    displayEmpty
                                                    value={metaData.map(
                                                        (item: any) => item.size
                                                    )}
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
                                                        <MenuItem key={name} value={name}>
                                                            {name}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>
                                            <P smFt1 className="text-muted mt-0 mb-0">
                                                e.g. 2.4, 2.6, 2.8
                                            </P>
                                            <div className="metadata-section">
                                                <table className="table border responsive">
                                                    <thead>
                                                    {metaData.length > 0 && (
                                                            <tr>
                                                                <th>Size</th>
                                                                <th>Price</th>
                                                                <th>Stock</th>
                                                                <th>Action</th>
                                                            </tr>
                                                    )}
                                                    </thead>
                                                    <tbody>
                                                        {metaData.map((item: any, index: any) => (
                                                            <tr className="" key={index}>
                                                                <td><input type="text" step="0.1" placeholder="Size" value={item.size} onChange={(e) => updateMetaData( index, "size", e.target.value ) }
                                                                /></td>
                                                                <td><input type="number" step="0.1" placeholder="Price" value={item.price} onChange={(e) => updateMetaData( index, "price", e.target.value ) }
                                                                /></td>
                                                                <td><input type="number" step="0.1" placeholder="Stock" value={item.stock} onChange={(e) => updateMetaData( index, "stock", e.target.value ) }
                                                                /></td>
                                                                <td><button type="button" onClick={() => removeSize(index)}>
                                                                    Remove
                                                                </button></td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                        <Error className={`${errorData.metaData ? 'py-0' : 'm-0 p-0'}`}>{errorData.metaData}</Error>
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
                                            <input type="file" multiple name="pdtImages" accept="image/*" onChange={onImgnChange} className="w-100" />
                                        </div>
                                        <Error className={`${errorData.pdtImages ? 'mt-1 py-0' : 'm-0 p-0'}`}>{errorData.pdtImages}</Error>
                                        {previewImages?.map((img, i) => {
                                            return <div key={i} className="mt-3 border rounded d-inline-block p-1 me-2 position-relative" onClick={() => removeImage(i)}>
                                                <Img src={img} alt="image" className="size80px" />
                                                <HighlightOffIcon className="close"/>
                                            </div>
                                        })}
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