<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, PUT, OPTIONS, PATCH, DELETE');
include('../config.php');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
	$data = array();
	$post_data = $_POST;
	$cid = $post_data['country_id'];
	unset($post_data['country_id']);
	$total_sum_arr = array_sum($post_data);
	$total_sum_arr_year = $total_sum_arr*12;
	if($cid != ''){
		$countrydata1 = mysqli_query($con,"select * from country_data where id = $cid");
		if(mysqli_num_rows($countrydata1)>0){
		$countrydata = mysqli_fetch_assoc($countrydata1);
		 $country_percentage = str_replace("%", "", $countrydata['safari']);
            // Current Year Calc Start
        	$input_google = str_replace(',','',$post_data['google']);
        	$input_facebook = str_replace(',','',$post_data['facebook']);
        	$input_snapchat = str_replace(',','',$post_data['snapchat']);
        	$input_tiktok = str_replace(',','',$post_data['tiktok']);
        	$input_twitter = str_replace(',','',$post_data['twitter']);
        	
    		if($post_data['email']){
    		$user_email = $post_data['email'];
    	    $sql = mysqli_query($con,"INSERT INTO user_details(email,country_id,google,facebook,snapchat,tiktok,twitter)VALUES ('".$user_email."','".$cid."','".$input_google."','".$input_facebook."','".$input_snapchat."','".$input_tiktok."','".$input_twitter."')");
    	    }
        
        
        	$google_data = ($input_google*$country_percentage)/100;
        	$facebook_data = ($input_facebook*$country_percentage)/100;
        	$snapchat_data = ($input_snapchat*$country_percentage)/100;
        	$tiktok_data = ($input_tiktok*$country_percentage)/100;
        	$twitter_data = ($input_twitter*$country_percentage)/100;
        
        	// Channels Data
        	$channels_data1 = mysqli_query($con,"select channels,lose_ratio from channel_ratio");
        	$channels_data = array();
        	while ($row = mysqli_fetch_assoc($channels_data1)){
        		$channels_data[$row['channels']]=str_replace("%", "", $row['lose_ratio']);
        	}
        
        	$google_data_main = ($google_data*$channels_data['Google'])/100;
        	$facebook_data_main = ($facebook_data*$channels_data['Facebook'])/100;
        	$snapchat_data_main = ($snapchat_data*$channels_data['Snapchat'])/100;
        	$tiktok_data_main = ($tiktok_data*$channels_data['Tiktok'])/100;
        	$twitter_data_main = ($twitter_data*$channels_data['Twitter'])/100;
        
        
        	$final_data[] = ($google_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	$final_data[] = ($facebook_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	$final_data[] = ($snapchat_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	$final_data[] = ($tiktok_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	$final_data[] = ($twitter_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	
        	$final_data_main = round(array_sum($final_data));
        	
        // 	$loss_percentage =  number_format((($final_data_main/$total_sum_arr)*100),2);
        	$loss_percentage =  round((($final_data_main/$total_sum_arr)*100));
        	$return_data['year'] = 2023;
    		$return_data['percentage'] = $loss_percentage;
    		$return_data['loss_amount'] = ($total_sum_arr_year*$loss_percentage)/100;
    		$return_data['total_amount'] = $total_sum_arr_year;
        	
        	// Current Year Calc End 
        	
        	// 2024 Calc Start
        	$input_google = str_replace(',','',$post_data['google']);
        	$input_facebook = str_replace(',','',$post_data['facebook']);
        	$input_snapchat = str_replace(',','',$post_data['snapchat']);
        	$input_tiktok = str_replace(',','',$post_data['tiktok']);
        	$input_twitter = str_replace(',','',$post_data['twitter']);
        
        
        // 	$google_data = ($input_google*$country_percentage)/100;
        // 	$facebook_data = ($input_facebook*$country_percentage)/100;
        // 	$snapchat_data = ($input_snapchat*$country_percentage)/100;
        // 	$tiktok_data = ($input_tiktok*$country_percentage)/100;
        // 	$twitter_data = ($input_twitter*$country_percentage)/100;
        
            $google_data = $input_google;
        	$facebook_data = $input_facebook;
        	$snapchat_data = $input_snapchat;
        	$tiktok_data = $input_tiktok;
        	$twitter_data = $input_twitter;
        
        	// Channels Data
        	$channels_data1 = mysqli_query($con,"select channels,lose_ratio from channel_ratio");
        	$channels_data = array();
        	while ($row = mysqli_fetch_assoc($channels_data1)){
        		$channels_data[$row['channels']]=str_replace("%", "", $row['lose_ratio']);
        	}
        
        	$google_data_main = ($google_data*$channels_data['Google'])/100;
        	$facebook_data_main = ($facebook_data*$channels_data['Facebook'])/100;
        	$snapchat_data_main = ($snapchat_data*$channels_data['Snapchat'])/100;
        	$tiktok_data_main = ($tiktok_data*$channels_data['Tiktok'])/100;
        	$twitter_data_main = ($twitter_data*$channels_data['Twitter'])/100;
        
        
        	$final_data1[] = ($google_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	$final_data1[] = ($facebook_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	$final_data1[] = ($snapchat_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	$final_data1[] = ($tiktok_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	$final_data1[] = ($twitter_data_main*get_annual_data($con, $total_sum_arr_year))/100;
        	
        	$final_data_main1 = round(array_sum($final_data1));
        	
        // 	$loss_percentage1 =  number_format((($final_data_main1/$total_sum_arr)*100),2);
        	$loss_percentage1 =  round((($final_data_main1/$total_sum_arr)*100));
        	$return_data1['year'] = 2024;
    		$return_data1['percentage'] = $loss_percentage1;
    		$return_data1['loss_amount'] = ($total_sum_arr_year*$loss_percentage1)/100;
    		$return_data1['total_amount'] = $total_sum_arr_year;
        	//2024 Calc End
        	
        	
        	
        	
		
		
		
		
		$return_data_main[] = $return_data;
		$return_data_main[] = $return_data1;

		$response['status'] = true;
		$response['message'] = "Data Found";
		$response['data'] = $return_data_main;
		header('Content-Type: application/json; charset=utf-8');
		echo json_encode($response);die;
	}else{
		$response['status'] = false;
		$response['message'] = "Country Data Not Found.";
		$response['data'] = (object) array();
		header('Content-Type: application/json; charset=utf-8');
		echo json_encode($response);die;
	}


	}else{

	$response['status'] = false;
	$response['message'] = "Country Id Required.";
	$response['data'] = (object) array();
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($response);die;
	}
}else{
	$response['status'] = false;
	$response['message'] = "Method Not Allowed. Use Get Method";
	$response['data'] = (object) array();
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($response);die;
}
?>