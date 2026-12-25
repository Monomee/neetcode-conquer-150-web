namespace Lessons;

public static class Greedy
{
    #region cookies
    // mỗi bé một bánh, bánh phải đủ lớn thì bé mới chịu
    public static int FeedChildren(int[] needs, int[] cookies)
    {
        Array.Sort(needs);
        Array.Sort(cookies); //# sort
        int child = 0; // bé dễ tính nhất chưa có bánh
        foreach (int cookie in cookies)
        {
            if (child == needs.Length) break;
            if (cookie >= needs[child]) child++; //# try
        }
        return child; //# done
    }
    #endregion

    #region lemonade
    // ly nước giá 5, khách đưa tờ 5, 10 hoặc 20, có thối được hết không
    public static bool CanGiveChange(int[] bills)
    {
        int fives = 0, tens = 0;
        foreach (int bill in bills)
        {
            if (bill == 5) fives++;
            else if (bill == 10) { fives--; tens++; }
            else if (tens > 0) { tens--; fives--; } // giữ lại tờ 5
            else fives -= 3;
            if (fives < 0) return false;
        }
        return true;
    }
    #endregion
}

public static class GreedyMistakes
{
    public static bool ChangeWrong(int[] bills)
    {
        int fives = 0, tens = 0;
        foreach (int bill in bills)
        {
            if (bill == 5) fives++;
            else if (bill == 10) (fives, tens) = (fives - 1, tens + 1);
            #region change-wrong
            // tiêu tờ 5 trước, mà tờ 5 thì lúc nào cũng cần
            else if (fives >= 3) fives -= 3;
            else { tens--; fives--; }
            #endregion
            if (fives < 0 || tens < 0) return false;
        }
        return true;
    }

    public static bool ChangeRight(int[] bills)
    {
        int fives = 0, tens = 0;
        foreach (int bill in bills)
        {
            if (bill == 5) fives++;
            else if (bill == 10) (fives, tens) = (fives - 1, tens + 1);
            #region change-right
            // tiêu tờ 10 trước, nó chỉ dùng được ở đây
            else if (tens > 0) { tens--; fives--; }
            else fives -= 3;
            #endregion
            if (fives < 0) return false;
        }
        return true;
    }

    public static int UnsortedWrong(int[] needs, int[] cookies)
    {
        #region unsorted-wrong
        // chưa xếp: bé khó tính đứng đầu chặn cả hàng
        int child = 0;
        foreach (int cookie in cookies)
            if (child < needs.Length && cookie >= needs[child])
                child++;
        #endregion
        return child;
    }

    public static int UnsortedRight(int[] needs, int[] cookies)
    {
        #region unsorted-right
        Array.Sort(needs);
        Array.Sort(cookies);
        int child = 0;
        foreach (int cookie in cookies)
            if (child < needs.Length && cookie >= needs[child])
                child++;
        #endregion
        return child;
    }
}
