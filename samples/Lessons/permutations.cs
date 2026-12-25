namespace Lessons;

public static class PermutationsLesson
{
    #region seats
    // xếp mọi người vào một hàng ghế, a và b không được ngồi cạnh nhau
    public static List<string> Seat(string people, char a, char b)
    {
        var result = new List<string>();
        var used = new bool[people.Length];
        var row = new List<char>();

        void Fill()
        {
            if (row.Count == people.Length)
            {
                result.Add(string.Concat(row)); //# full
                return;
            }
            for (int i = 0; i < people.Length; i++)
            {
                if (used[i]) continue; // đã có ghế rồi
                if (row.Count > 0 && Clash(row[^1], people[i])) continue; //# clash
                used[i] = true;
                row.Add(people[i]); //# choose
                Fill();
                row.RemoveAt(row.Count - 1);
                used[i] = false; //# undo
            }
        }

        bool Clash(char x, char y) => (x == a && y == b) || (x == b && y == a);

        Fill();
        return result; //# done
    }
    #endregion
}

public static class PermutationsMistakes
{
    public static List<string> UsedWrong(string people)
    {
        var result = new List<string>();
        var used = new bool[people.Length];
        var row = new List<char>();
        void Fill()
        {
            if (row.Count == people.Length) { result.Add(string.Concat(row)); return; }
            for (int i = 0; i < people.Length; i++)
            {
                if (used[i]) continue;
                #region used-wrong
                used[i] = true;
                row.Add(people[i]);
                Fill();
                // ghế trống lại, nhưng người vẫn bị coi là bận
                row.RemoveAt(row.Count - 1);
                #endregion
            }
        }
        Fill();
        return result;
    }

    public static List<string> UsedRight(string people)
    {
        var result = new List<string>();
        var used = new bool[people.Length];
        var row = new List<char>();
        void Fill()
        {
            if (row.Count == people.Length) { result.Add(string.Concat(row)); return; }
            for (int i = 0; i < people.Length; i++)
            {
                if (used[i]) continue;
                #region used-right
                used[i] = true;
                row.Add(people[i]);
                Fill();
                // trả lại đủ cả hai thứ đã đổi
                row.RemoveAt(row.Count - 1);
                used[i] = false;
                #endregion
            }
        }
        Fill();
        return result;
    }
}
