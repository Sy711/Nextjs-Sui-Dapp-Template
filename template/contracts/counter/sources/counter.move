/// 示例合约：共享计数器，用于演示前端与链上交互
module counter::counter;

use sui::event;

public struct Counter has key {
    id: UID,
    value: u64,
}

public struct CounterEvent has copy, drop {
    value: u64,
}

fun init(ctx: &mut TxContext) {
    transfer::share_object(Counter {
        id: object::new(ctx),
        value: 0,
    });
}

public fun increment(counter: &mut Counter) {
    counter.value = counter.value + 1;
    event::emit(CounterEvent { value: counter.value });
}

public fun value(counter: &Counter): u64 {
    counter.value
}
