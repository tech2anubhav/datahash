<?php
$con = mysqli_connect("dreamcast.cluster-c4bansvrzepq.ap-south-1.rds.amazonaws.com","datahashroas","KzKNGzhQm20YXxWB?","datahashroas");

// Check connection
if (mysqli_connect_errno()) {
  echo "Failed to connect to MySQL: " . mysqli_connect_error();
  exit();
}

function get_annual_data($con,$range){
    // $range_data1 = mysqli_query($con,"select * from annual_spend where $range BETWEEN annual_spend_min AND annual_spend_max");
    $range_data1 = mysqli_query($con,"select * from annual_spend where id =(select max(id) from annual_spend where annual_spend_min<$range)");
        $range_data = mysqli_fetch_assoc($range_data1);
        return str_replace("%", "", $range_data['loss_factor']);
}

function get_datahashplan($con,$range){
    $range_data1 = mysqli_query($con,"select * from annual_spend where $range BETWEEN annual_spend_min AND annual_spend_max");
        $range_data = mysqli_fetch_assoc($range_data1);
        return str_replace("%", "", $range_data['datahash_plan']);
}

function get_recovery_weight($con,$fpd_field){
    $weight_data1 = mysqli_query($con,"select * from weight where fpd_field ='".$fpd_field."'");
        $weight_data = mysqli_fetch_assoc($weight_data1);
        return str_replace("%", "", $weight_data['recovery_weight']);
}

?>