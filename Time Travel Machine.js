function checkevenorodd(num) {
    if (num%2===0) {
        console.log(num + " is even");
        return "even";
    } else {
        console.log(num + " is odd");
        return "odd";
    }
 }
checkevenorodd(8);
checkevenorodd(3);
checkevenorodd(0);
