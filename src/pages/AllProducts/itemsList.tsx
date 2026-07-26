import { Grid, Modal, Typography } from "@mui/material";
import { ButtonSec, H3, Img, ModalBox, P } from "../../assets/css/styledcomponents";
import { useNavigate } from 'react-router-dom';
import catImg from "../../assets/images/icons/heart.png";
import { useEffect, useState } from "react";

const ItemsList = ({ currentItems, type, getEditAndDeleteData }: any) => {
  const navigate = useNavigate();
  const [ getData, setGetData ] = useState(currentItems || []);
  const [ loading, setLoading ] = useState(false);
  const [ id, setId ] = useState(false);
  const [ isDeleteConfirmPopup, setIsDeleteConfirmPopup ] = useState(false);
  const [ userData, setUserData ] = useState<any>({});


  useEffect(() => {
    setLoading(true);
    // console.log(currentItems, type);
    if (currentItems?.length > 0) {
      setGetData(currentItems);
      setLoading(false);
    } else if (currentItems?.length === 0 || currentItems === undefined) {
      setLoading(false);
      setGetData([]);
    }
  }, [currentItems])

  const handleClick = (data: any, itemType: any) => {
    if (itemType === "edit") {
      // getEditAndDeleteData(data, "edit");
      if (type === "category") {
        navigate(`/admin/categories/edit/${data}`)
      } else if (type === "product") {
        navigate(`/admin/products/edit/${data}`)
      }
    } else if (itemType === "delete") {
      setId(data)
      setIsDeleteConfirmPopup(true);
    } else if (itemType === "deleteConfirm") {
      getEditAndDeleteData(data, "delete")
      setIsDeleteConfirmPopup(false);
    } else if (itemType === "view") {
      // console.log(data, "test");
      
      setUserData(data)
      setIsDeleteConfirmPopup(true);
    } 
  };

  return (
    <Grid container className={`${getData?.length === 0 ? "empty" : ""} banner-content w-100`} columns={{ xs: 10, sm: 12, md: 12, lg: 10 }} justifyContent={`${type === "category" ? "start" : "start"}`}>
      <div className="table-wrapper w-100 mt-3">
        {type === "category" && (
            loading ? (
              <p>Loading categories...</p>
            ) : (
              <table className="table responsive w-100">
                <thead>
                  <tr>
                    <th>S.no</th>
                    <th>Image</th>
                    <th>Category Name</th>
                    <th>Products</th>
                    <th className="text-center">Status</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {getData.length === 0 ? (
                    <tr>
                      <td colSpan={8}>
                        No Categories found
                      </td>
                    </tr>
                  ) : (
                    getData && getData.map((item: any, i: any) => {
                    return <tr key={i} className="">
                        <td>{i + 1}</td>
                        <td><Img src={!item.catImg.includes("blob") ? item.catImg : catImg} alt={item.catName} className="size80px" /></td>
                        <td><H3 smFt className="">{item.catName}</H3></td>
                        <td><P smFt className="">{item.catName}</P></td>
                        <td className="text-center"><P smFt className={`${item.catStatus === "Active" ? "active" : "inactive"}`}>{item.catStatus}</P></td>
                        <td className="text-center">
                            <ButtonSec className="button button-primary me-2" onClick={() => handleClick(item._id, "edit")}>
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-pencil mb-1" viewBox="0 0 16 16">
                                <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                              </svg>
                            </ButtonSec>
    
                            <ButtonSec className="button button-outline-dark rounded-1 p-1 py-0" onClick={() => handleClick(item._id, "delete")} data-bs-target="#staticBackdrop">
                              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash" viewBox="0 0 16 16">
                                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                                <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                              </svg>
                            </ButtonSec>
                        </td>
                      </tr>
                    })
                  )}
                </tbody>
              </table>
            )
        )}
        {type === "product" && (
          loading ? (
            <p>Loading categories...</p>
          ) : (
            <table className="table responsive w-100">
              <thead>
                <tr>
                  <th>S.no</th>
                  <th>Image</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th className="text-center">Status</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {getData?.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center">
                      No products found
                    </td>
                  </tr>
                ) : (
                  getData && getData.map((item: any, i: any) => {
                  return <tr key={i} className="">
                      <td>{i + 1}</td>
                        <td><Img src={!item.pdtImages[0].includes("blob") ? item.pdtImages[0] : catImg} alt={item.pdtName} className="size80px" /></td>
                      <td><H3 smFt className="">{item.pdtName}</H3></td>
                      <td><P smFt className="">{item.category}</P></td>
                      <td><P smFt className="">{item?.metaData[0]?.price}</P></td>
                      <td><P smFt className="">{item?.metaData[0]?.stock}</P></td>
                      <td className="text-center"><P smFt className={`${item.pdtStatus === "Active" ? "active" : "inactive"}`}>{item.pdtStatus}</P></td>
                      <td className="text-center">
                          <ButtonSec className="button button-primary me-2" onClick={() => handleClick(item._id, "edit")}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-pencil mb-1" viewBox="0 0 16 16">
                              <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.168.11l-5 2a.5.5 0 0 1-.65-.65l2-5a.5.5 0 0 1 .11-.168zM11.207 2.5 13.5 4.793 14.793 3.5 12.5 1.207zm1.586 3L10.5 3.207 4 9.707V10h.5a.5.5 0 0 1 .5.5v.5h.5a.5.5 0 0 1 .5.5v.5h.293zm-9.761 5.175-.106.106-1.528 3.821 3.821-1.528.106-.106A.5.5 0 0 1 5 12.5V12h-.5a.5.5 0 0 1-.5-.5V11h-.5a.5.5 0 0 1-.468-.325"/>
                            </svg>
                          </ButtonSec>
  
                          <ButtonSec className="button button-outline-dark rounded-1 p-1 py-0" onClick={() => handleClick(item._id, "delete")} data-bs-target="#staticBackdrop">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-trash" viewBox="0 0 16 16">
                              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
                              <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
                            </svg>
                          </ButtonSec>
                      </td>
                    </tr>
                  })
                )}
              </tbody>
            </table>
          )
        )}
        {type === "customer" && (
            loading ? (
              <p>Loading customers...</p>
            ) : (
              <table className="table responsive w-100">
                <thead>
                  <tr>
                    <th>S.no</th>
                    <th>Image</th>
                    <th>Customer Name</th>
                    <th>Customer Email</th>
                    <th>Customer PhoneNo</th>
                    <th className="text-center">Status</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {getData.length === 0 ? (
                    <tr>
                      <td colSpan={8}>
                        No customers found
                      </td>
                    </tr>
                  ) : (
                    getData && getData.map((item: any, i: any) => {
                    return <tr key={i} className="">
                        <td>{i + 1}</td>
                        <td><Img src={catImg} alt={item.fullName} className="sizeh20px" /></td>
                        <td><H3 smFt className="">{item.fullName}</H3></td>
                        <td><P smFt className="">{item.email}</P></td>
                        <td><P smFt className="">{item.phoneNo}</P></td>
                        <td className="text-center"><P smFt className={`${item.status === "Active" ? "active" : "inactive"}`}>{item.status}</P></td>
                        <td className="text-center">
                            <ButtonSec className="button button-primary me-2" onClick={() => handleClick(item, "view")}>
                             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#b2666c" className="bi bi-eye-fill mb-1" viewBox="0 0 16 16">
                                <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
                                <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
                              </svg>
                            </ButtonSec>
    
                            <ButtonSec className="button button-outline-dark rounded-1 p-1 py-0" onClick={() => handleClick(item._id, "")} data-bs-target="#staticBackdrop">
                              Deactive
                            </ButtonSec>
                        </td>
                      </tr>
                    })
                  )}
                </tbody>
              </table>
            )
        )}
        {type === "order" && (
            loading ? (
              <p>Loading orders...</p>
            ) : (
              <table className="table responsive w-100">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Payment</th>
                    <th className="text-center">Status</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {getData.length === 0 ? (
                    <tr>
                      <td colSpan={8}>
                        No products found
                      </td>
                    </tr>
                  ) : (
                    getData && getData.map((item: any, i: any) => {
                    return <tr key={i} className="">
                        <td>{item._id}</td>
                        <td><H3 smFt className="">{item.fullName}</H3></td>
                        <td><P smFt className="">{item.createdAt}</P></td>
                        <td><P smFt className="">{item.amount}</P></td>
                        <td><P smFt className="text-capitalize">{item.payment}</P></td>
                        <td className="text-center"><P smFt className={`${item.status === "inprogress" ? "active" : "inactive"}`}>
                          {item.status === "inprogress" ? "Accepted" : ""}
                        </P></td>
                        <td className="text-center">
                            <ButtonSec className="button button-primary me-2" onClick={() => handleClick(item, "view")}>
                             <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="#b2666c" className="bi bi-eye-fill mb-1" viewBox="0 0 16 16">
                                <path d="M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0"/>
                                <path d="M0 8s3-5.5 8-5.5S16 8 16 8s-3 5.5-8 5.5S0 8 0 8m8 3.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7"/>
                              </svg>
                            </ButtonSec>
                        </td>
                      </tr>
                    })
                  )}
                </tbody>
              </table>
            )
        )}
      </div>
      {isDeleteConfirmPopup && (
        <Modal
          open={isDeleteConfirmPopup}
          onClose={() => setIsDeleteConfirmPopup(false)}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          {type === "customer" ? (
            <ModalBox className="">
              <Typography id="modal-modal-title" variant="h6" component="h2">
                User Details
              </Typography>
              <div className="d-flex align-items-center">
                  <H3 smFt>User Name :</H3>
                  <P smFt className="ms-2 mb-0">{userData?.fullName}</P>
              </div>
               <div className="d-flex align-items-center">
                  <H3 smFt>User Email :</H3>
                  <P smFt className="ms-2 mb-0">{userData?.email}</P>
              </div>
               <div className="d-flex align-items-center">
                  <H3 smFt>User PhoneNo :</H3>
                  <P smFt className="ms-2 mb-0">{userData?.phoneNo}</P>
              </div>
              <ButtonSec className="button button-outline-dark rounded py-1 mt-3 px-3" onClick={() => setIsDeleteConfirmPopup(false)}>Close</ButtonSec>
            </ModalBox>
          ) : type === "order" ? (
            <ModalBox className="">
              <Typography id="modal-modal-title" variant="h6" component="h2">
                User Details
              </Typography>
              <div className="d-flex align-items-center">
                  <H3 smFt>User Name :</H3>
                  <P smFt className="ms-2 mb-0">{userData?.fullName}</P>
              </div>
               <div className="d-flex align-items-center">
                  <H3 smFt>User Email :</H3>
                  <P smFt className="ms-2 mb-0">{userData?.email}</P>
              </div>
              <ButtonSec className="button button-outline-dark rounded py-1 mt-3 px-3" onClick={() => setIsDeleteConfirmPopup(false)}>Close</ButtonSec>
            </ModalBox>
          ) :(
            <ModalBox className="text-center">
              <Typography id="modal-modal-title" variant="h6" component="h2">
                Are you sure confirm to delete category?
              </Typography>
              <ButtonSec className="button button-dark rounded py-1 mt-3 px-3 me-3" onClick={() => handleClick(id, "deleteConfirm")}>Yes</ButtonSec>
              <ButtonSec className="button button-outline-dark rounded py-1 mt-3 px-3" onClick={() => setIsDeleteConfirmPopup(false)}>No</ButtonSec>
            </ModalBox>
          )}
          </Modal>
      )}
    </Grid>
  );
};

export default ItemsList;
