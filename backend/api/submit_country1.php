<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, PUT, OPTIONS, PATCH, DELETE');
include('../config.php');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
	$data = array();
	$post_data = $_POST;
	$cid = $post_data['country_id'];
	echo "<pre>";
	print_r($post_data);
	echo "</pre>";
	unset($post_data['country_id']);
	$total_sum_arr = array_sum($post_data);
	echo "<br>Total= ".array_sum($post_data);
	echo "<br>";
	if($cid != ''){
		$countrydata1 = mysqli_query($con,"select * from country_data where id = $cid");
		$countrydata = mysqli_fetch_assoc($countrydata1);
		echo $country_percentage = str_replace("%", "", $countrydata['safari']);
		echo "<br><br><br>";
		echo "<br>".$google_data = str_replace(',','',$post_data['google'])+((str_replace(',','',$post_data['google'])*$country_percentage)/100);
		echo "<br>".$facebook_data = str_replace(',','',$post_data['facebook'])+((str_replace(',','',$post_data['facebook'])*$country_percentage)/100);
		echo "<br>".$snapchat_data = str_replace(',','',$post_data['snapchat'])+((str_replace(',','',$post_data['snapchat'])*$country_percentage)/100);
		echo "<br>".$tiktok_data = str_replace(',','',$post_data['tiktok'])+((str_replace(',','',$post_data['tiktok'])*$country_percentage)/100);
		echo "<br>".$twitter_data = str_replace(',','',$post_data['twitter'])+((str_replace(',','',$post_data['twitter'])*$country_percentage)/100);

		echo "<br><br>";

		// Channels Data
		$channels_data1 = mysqli_query($con,"select channels,lose_ratio from channel_ratio");
		$channels_data = array();
		while ($row = mysqli_fetch_assoc($channels_data1)){
			$channels_data[$row['channels']]=str_replace("%", "", $row['lose_ratio']);
		}

		echo "<br>".$google_data_main = $google_data+(($google_data*$channels_data['Google'])/100);
		echo "<br>".$facebook_data_main = $facebook_data+(($facebook_data*$channels_data['Facebook'])/100);
		echo "<br>".$snapchat_data_main = $snapchat_data+(($snapchat_data*$channels_data['Snapchat'])/100);
		echo "<br>".$tiktok_data_main = $tiktok_data+(($tiktok_data*$channels_data['Tiktok'])/100);
		echo "<br>".$twitter_data_main = $twitter_data+(($twitter_data*$channels_data['Twitter'])/100);

	echo "<br><br><br>";
		echo "<br>".$final_date[] = $google_data_main+(($google_data_main*get_annual_data($con, $total_sum_arr))/100);
		echo "<br>".$final_date[] = $facebook_data_main+(($facebook_data_main*get_annual_data($con, $total_sum_arr))/100);
		echo "<br>".$final_date[] = $snapchat_data_main+(($snapchat_data_main*get_annual_data($con, $total_sum_arr))/100);
		echo "<br>".$final_date[] = $tiktok_data_main+(($tiktok_data_main*get_annual_data($con, $total_sum_arr))/100);
		echo "<br>".$final_date[] = $twitter_data_main+(($twitter_data_main*get_annual_data($con, $total_sum_arr))/100);
	echo "<br><br><br>";
	echo array_sum($final_date);




	}else{

	// $response['status'] = true;
	// $response['message'] = "Data Found";
	// $response['data'] = $data;
	// header('Content-Type: application/json; charset=utf-8');
	// echo json_encode($response);die;
	}
}else{
	$response['status'] = false;
	$response['message'] = "Method Not Allowed. Use Get Method";
	$response['data'] = array();
	header('Content-Type: application/json; charset=utf-8');
	echo json_encode($response);die;
}
?>