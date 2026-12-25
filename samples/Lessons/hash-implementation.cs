namespace Lessons;

#region my-hash-map
public class MyHashMap
{
    private List<(string Key, int Value)>[] buckets = NewBuckets(4);
    public int Count { get; private set; }

    public void Put(string key, int value)
    {
        var bucket = buckets[IndexOf(key)]; //# put-index
        for (int i = 0; i < bucket.Count; i++)
            if (bucket[i].Key == key) //# put-compare
            {
                bucket[i] = (key, value); //# put-replace
                return;
            }

        bucket.Add((key, value)); //# put-add
        Count++;
        if (Count > buckets.Length)
            Grow();
    }

    public bool TryGetValue(string key, out int value)
    {
        foreach (var entry in buckets[IndexOf(key)]) //# get-index
            if (entry.Key == key) //# get-compare
            {
                value = entry.Value; //# get-found
                return true;
            }
        value = 0;
        return false; //# get-missing
    }

    public bool Remove(string key)
    {
        var bucket = buckets[IndexOf(key)];
        int removed = bucket.RemoveAll(entry => entry.Key == key);
        Count -= removed;
        return removed > 0;
    }

    private void Grow()
    {
        var old = buckets;
        buckets = NewBuckets(old.Length * 2); //# grow-alloc
        foreach (var bucket in old)
            foreach (var entry in bucket)
                buckets[IndexOf(entry.Key)].Add(entry); //# grow-move
    }

    private int IndexOf(string key) => Hash(key) % buckets.Length;

    public static int Hash(string key)
    {
        int hash = 0;
        foreach (char c in key)
            hash = hash * 31 + c;
        // bỏ dấu âm nếu bị tràn số
        return hash & int.MaxValue;
    }

    private static List<(string, int)>[] NewBuckets(int size)
    {
        var result = new List<(string, int)>[size];
        for (int i = 0; i < size; i++)
            result[i] = [];
        return result;
    }
}
#endregion

#pragma warning disable CS0659 // cố tình thiếu GetHashCode
#region equals-wrong
public class SpotWrong
{
    public int X, Y;

    public override bool Equals(object? other) =>
        other is SpotWrong s && s.X == X && s.Y == Y;
}
#endregion
#pragma warning restore CS0659

#region equals-right
public class Spot
{
    public int X, Y;

    public override bool Equals(object? other) =>
        other is Spot s && s.X == X && s.Y == Y;

    public override int GetHashCode() =>
        HashCode.Combine(X, Y);
}
#endregion

#region struct-wrong
public struct CellSlow
{
    public int X, Y;
}
#endregion

#region struct-right
public struct Cell : IEquatable<Cell>
{
    public int X, Y;

    public bool Equals(Cell other) =>
        X == other.X && Y == other.Y;

    public override bool Equals(object? other) =>
        other is Cell cell && Equals(cell);

    public override int GetHashCode() =>
        HashCode.Combine(X, Y);
}
#endregion

public static class HashImplementationMistakes
{
    public static bool ChangeKeyWrong()
    {
        #region change-key-wrong
        var names = new Dictionary<Spot, string>();
        var door = new Spot { X = 1, Y = 2 };
        names[door] = "cửa";
        // hash đổi, nhưng mục vẫn nằm ở ngăn cũ
        door.X = 5;
        bool found = names.ContainsKey(door); // false
        #endregion
        return found;
    }

    public static bool ChangeKey()
    {
        #region change-key-right
        var names = new Dictionary<Spot, string>();
        var door = new Spot { X = 1, Y = 2 };
        names[door] = "cửa";
        // lấy ra, sửa, rồi cất lại
        names.Remove(door);
        door.X = 5;
        names[door] = "cửa";
        bool found = names.ContainsKey(door); // true
        #endregion
        return found;
    }
}
