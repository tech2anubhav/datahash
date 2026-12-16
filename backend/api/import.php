<?php
include('../config.php');
// $File = 'country_data.csv';
$File = 'country_code.csv';

$arrResult  = array();
$handle     = fopen($File, "r");
if(empty($handle) === false) {
    $count = 0;
    while(($data = fgetcsv($handle, 1000, ",")) !== FALSE){
        if($count>0){
          $cname = $data[0];
          $code = $data[1];
        //   $ios = $data[2];
        //   $date = date('Y:m:d H:i:s');
          // $sql = mysqli_query($con,"INSERT INTO country_data(country_name, safari, ios, created_at)VALUES ('".$cname."','".$safari."','".$ios."','".$date."')");
          $update = mysqli_query($con,"update country_data set country_code='".$code."' where country_name='".$cname."' ");
        }
        $count++;
    }
    fclose($handle);
}
// echo "<pre>";
// print_r($arrResult);
// echo "</pre>";

?>