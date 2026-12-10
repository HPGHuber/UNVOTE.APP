module unvote::registry {
    use std::option;

    public struct Target has key, store {
        id: UID,
        name: vector<u8>,
        votes: u64,
    }

    public struct NullifierRegistry has key {
        id: UID,
        nullifiers: vector<vector<u8>>,
    }

    public fun create_target(ctx: &mut TxContext, name: vector<u8>) {
        transfer::share_object(Target { id: object::new(ctx), name, votes: 0 });
    }

    public fun unvote(target: &mut Target, registry: &mut NullifierRegistry, nullifier: vector<u8>) {
        assert!(!vector::contains(&registry.nullifiers, &nullifier), 1);
        vector::push_back(&mut registry.nullifiers, nullifier);
        target.votes = target.votes + 1;
    }
}
