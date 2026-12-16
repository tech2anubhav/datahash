<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, PUT, OPTIONS, PATCH, DELETE');
include('../config.php');
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
	$countrylist1 = mysqli_query($con,"select id,country_name,country_code from country_data");
	$countrylist = mysqli_fetch_all($countrylist1);
	$response['status'] = true;
	$response['message'] = "Data Found";
	$response['data'] = $countrylist;
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($response);die;
}else{
	$response['status'] = false;
	$response['message'] = "Method Not Allowed. Use Get Method";
	$response['data'] = array();
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($response);die;
}
?>