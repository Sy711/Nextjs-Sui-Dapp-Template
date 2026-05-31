#[test_only]
module counter::counter_tests;

use counter::counter::{Self, Counter};

#[test]
fun test_increment() {
    let mut scenario = test_scenario::begin(@0x1);
    {
        counter::init(test_scenario::ctx(&mut scenario));
    };

    test_scenario::next_tx(&mut scenario, @0x1);
    {
        let mut counter = test_scenario::take_shared<Counter>(&scenario);
        counter::increment(&mut counter);
        assert!(counter::value(&counter) == 1, 0);
        test_scenario::return_shared(counter);
    };

    test_scenario::end(scenario);
}
