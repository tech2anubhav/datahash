<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, PUT, OPTIONS, PATCH, DELETE');
include('../config.php');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
	$post_data = $_POST;
	$input_amount = $post_data['loss_amount'];
	$total_amount = $post_data['total_amount'];
	$input_email = @$post_data['email'];
	$input_mobile = @$post_data['mobile'];
	$input_firstname = @$post_data['firstname'];
	$input_lastname = @$post_data['lastname'];
	$email_amount=0;
	$mobile_amount=0;
	$firstname_amount=0;
	$lastname_amount=0;
	if($input_email){ $email_amount = round(($input_amount*get_recovery_weight($con,'email'))/100);}
	if($input_mobile){ $mobile_amount = round(($input_amount*get_recovery_weight($con,'mobile'))/100);}
	if($input_firstname){ $firstname_amount = round(($input_amount*get_recovery_weight($con,'firstname'))/100);}
	if($input_lastname){ $lastname_amount = round(($input_amount*get_recovery_weight($con,'lastname'))/100);}
	
	$exp_cose = get_datahashplan($con, $total_amount);

	$data_arr['email'] = $email_amount;
	$data_arr['mobile'] = $mobile_amount;
	$data_arr['firstname'] = $firstname_amount;
	$data_arr['lastname'] = $lastname_amount;
	$data_arr['total'] = array_sum($data_arr);
	
	$datahash_roas = ($data_arr['total']/$exp_cose)*100;
	
	$data_arr['expected_cost'] = $exp_cose;
	$data_arr['datahash_roas'] = round($datahash_roas);
	
	$response['status'] = true;
	$response['message'] = "Success";
	$response['data'] = $data_arr;
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($response);die;


}else{
	$response['status'] = false;
	$response['message'] = "Method Not Allowed. Use Get Method";
	$response['data'] = (object) array();
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($response);die;
}
?>